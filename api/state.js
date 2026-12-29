import {
  authenticatedUser,
  databaseRequest,
  parseBody,
  send,
  verifyProfileToken
} from "./supabase.js";

const validEntry = value => typeof value === "string" && /^[A-Za-z0-9_-]{1,128}$/.test(value);
const validProfile = value => /^p[1-4]$/.test(value);

async function importLegacy(userId, entries) {
  if (!Array.isArray(entries) || entries.length > 3000) {
    throw new Error("Invalid legacy data");
  }
  const rows = [];
  for (const entry of entries) {
    if (!entry || typeof entry.id !== "string" || !validEntry(entry.id) ||
      !entry.value || typeof entry.value !== "object" || Array.isArray(entry.value) ||
      JSON.stringify(entry.value).length > 16_384) continue;
    if (entry.id === "profiles") continue;

    const match = entry.id.match(/^(p[1-4])-(.+)$/);
    if (match && validEntry(match[2])) {
      rows.push({
        user_id: userId,
        scope: match[1],
        entry_id: match[2],
        value: entry.value
      });
    } else if (entry.id.startsWith("c-") && typeof entry.value.t === "string") {
      rows.push({
        user_id: userId,
        scope: "global",
        entry_id: entry.id,
        value: entry.value
      });
    }
  }
  if (!rows.length) return 0;
  await databaseRequest("tracker_account_state?on_conflict=user_id,scope,entry_id", {
    method: "POST",
    body: rows,
    prefer: "resolution=ignore-duplicates,return=minimal"
  });
  return rows.length;
}

export default async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return send(res, 405, { error: "Method not allowed" });
  }

  try {
    const auth = await authenticatedUser(req, res);
    if (!auth) return send(res, 401, { error: "Sign in required" });
    const userId = auth.user.id;
    const url = new URL(req.url || "/", `https://${req.headers.host || "localhost"}`);

    if (req.method === "POST") {
      const body = await parseBody(req);
      if (!body || typeof body !== "object" || Array.isArray(body)) {
        return send(res, 400, { error: "Invalid request body" });
      }
      if (body.action === "importLegacy") {
        const imported = await importLegacy(userId, body.entries);
        return send(res, 200, { ok: true, imported });
      }

      if (!validEntry(body.id) || !body.value || typeof body.value !== "object" ||
        Array.isArray(body.value)) {
        return send(res, 400, { error: "Invalid state entry" });
      }
      if (Object.hasOwn(body.value, "done") && typeof body.value.done !== "boolean") {
        return send(res, 400, { error: "The done value must be a boolean" });
      }
      if (JSON.stringify(body.value).length > 16_384) {
        return send(res, 413, { error: "Entry is too large" });
      }

      const profileKey = verifyProfileToken(req.headers["x-profile-token"], userId);
      if (!profileKey) return send(res, 403, { error: "Unlock a profile first" });

      const profileEntry = body.id.match(/^(p[1-4])-(.+)$/);
      let scope;
      let entryId;
      if (profileEntry) {
        if (profileEntry[1] !== profileKey || !validEntry(profileEntry[2])) {
          return send(res, 403, { error: "Entry does not belong to the unlocked profile" });
        }
        scope = profileKey;
        entryId = profileEntry[2];
      } else if (body.id.startsWith("c-") && typeof body.value.t === "string") {
        scope = "global";
        entryId = body.id;
      } else {
        return send(res, 400, { error: "Invalid entry scope" });
      }

      await databaseRequest("rpc/save_tracker_entry", {
        method: "POST",
        body: {
          p_user_id: userId,
          p_scope: scope,
          p_entry_id: entryId,
          p_value: body.value,
          p_profile_key: scope === "global" ? null : profileKey
        }
      });
      return send(res, 200, { ok: true });
    }

    const profileKey = url.searchParams.get("profile") || "";
    if (!validProfile(profileKey) ||
      verifyProfileToken(req.headers["x-profile-token"], userId) !== profileKey) {
      return send(res, 403, { error: "Unlock this profile first" });
    }

    const rows = await databaseRequest(
      `tracker_account_state?select=scope,entry_id,value&user_id=eq.${encodeURIComponent(userId)}&scope=in.(global,${profileKey})`
    );
    const profiles = await databaseRequest(
      `tracker_profiles?select=profile_key,name&user_id=eq.${encodeURIComponent(userId)}`
    );
    const result = { profiles: { n: ["Pascal", "Baby", "Profil 3", "Profil 4"] } };
    profiles.forEach(({ profile_key, name }) => {
      const index = Number(profile_key.slice(1)) - 1;
      if (index >= 0 && index < 4) result.profiles.n[index] = name;
    });
    rows.forEach(({ scope, entry_id, value }) => {
      result[scope === "global" ? entry_id : `${profileKey}-${entry_id}`] = value;
    });
    return send(res, 200, result);
  } catch (error) {
    console.error("tracker_state API error:", error);
    const status = error.message === "Request body is too large" ? 413 : error.status || 503;
    return send(res, status, { error: error.message });
  }
}
