import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import {
  authenticatedUser,
  createProfileToken,
  clearProfileCookie,
  databaseRequest,
  parseBody,
  profileTokenForRequest,
  setProfileCookie,
  send,
} from "./supabase.js";

const scrypt = promisify(scryptCallback);
const defaultNames = ["Pascal", "Baby", "Profil 3", "Profil 4"];
const validProfile = value => /^p[1-4]$/.test(value);

async function listProfiles(userId) {
  let rows = await databaseRequest(
    `tracker_profiles?select=profile_key,name,pin_hash&user_id=eq.${encodeURIComponent(userId)}`
  );
  if (rows.length < 4) {
    await databaseRequest("tracker_profiles?on_conflict=user_id,profile_key", {
      method: "POST",
      body: defaultNames.map((name, index) => ({
        user_id: userId,
        profile_key: `p${index + 1}`,
        name,
        pin_hash: null
      })),
      prefer: "resolution=ignore-duplicates,return=minimal"
    });
    rows = await databaseRequest(
      `tracker_profiles?select=profile_key,name,pin_hash&user_id=eq.${encodeURIComponent(userId)}`
    );
  }
  return rows;
}

async function hashPin(pin) {
  const salt = randomBytes(16);
  const hash = await scrypt(pin, salt, 64);
  return `${salt.toString("base64url")}.${Buffer.from(hash).toString("base64url")}`;
}

async function pinMatches(pin, stored) {
  if (typeof pin !== "string" || typeof stored !== "string") return false;
  const [saltText, hashText, ...extra] = stored.split(".");
  if (!saltText || !hashText || extra.length) return false;
  try {
    const expected = Buffer.from(hashText, "base64url");
    const actual = Buffer.from(await scrypt(pin, Buffer.from(saltText, "base64url"), expected.length));
    return expected.length === actual.length && timingSafeEqual(expected, actual);
  } catch {
    return false;
  }
}

async function isLocked(userId, profileKey) {
  const rows = await databaseRequest(
    `tracker_pin_attempts?select=failed_count,blocked_until&user_id=eq.${encodeURIComponent(userId)}&profile_key=eq.${profileKey}`
  );
  return rows[0]?.blocked_until && new Date(rows[0].blocked_until).getTime() > Date.now();
}

async function recordFailure(userId, profileKey) {
  await databaseRequest("rpc/register_tracker_pin_failure", {
    method: "POST",
    body: { p_user_id: userId, p_profile_key: profileKey }
  });
}

async function clearFailures(userId, profileKey) {
  await databaseRequest(
    `tracker_pin_attempts?user_id=eq.${encodeURIComponent(userId)}&profile_key=eq.${profileKey}`,
    { method: "DELETE" }
  );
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
    const unlockedProfile = profileTokenForRequest(req, userId);

    if (req.method === "GET") {
      const profiles = await listProfiles(userId);
      return send(res, 200, profiles.map(profile => ({
        key: profile.profile_key,
        name: profile.name,
        hasPin: Boolean(profile.pin_hash)
      })));
    }

    const body = await parseBody(req);
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return send(res, 400, { error: "Invalid request body" });
    }
    if (body.action === "importLegacyNames") {
      if (!Array.isArray(body.names) || body.names.length !== 4 ||
        body.names.some(name => typeof name !== "string" || !name.trim() || name.trim().length > 20)) {
        return send(res, 400, { error: "Invalid legacy profile names" });
      }
      const current = await listProfiles(userId);
      await Promise.all(current.map((profile, index) => {
        const name = body.names[index].trim();
        if (profile.name !== defaultNames[index] || name === defaultNames[index]) return null;
        return databaseRequest(
          `tracker_profiles?user_id=eq.${encodeURIComponent(userId)}&profile_key=eq.${profile.profile_key}`,
          { method: "PATCH", body: { name }, prefer: "return=minimal" }
        );
      }));
      return send(res, 200, { ok: true });
    }
    if (body.action === "lock") {
      clearProfileCookie(req, res);
      return send(res, 200, { ok: true });
    }
    if (!validProfile(body.profileKey)) {
      return send(res, 400, { error: "Invalid profile" });
    }
    const rows = await databaseRequest(
      `tracker_profiles?select=profile_key,name,pin_hash&user_id=eq.${encodeURIComponent(userId)}&profile_key=eq.${body.profileKey}`
    );
    const profile = rows[0];
    if (!profile) return send(res, 404, { error: "Profile not found" });

    if (body.action === "unlock") {
      if (!profile.pin_hash) return send(res, 409, { error: "PIN_NOT_SET" });
      if (await isLocked(userId, profile.profile_key)) {
        return send(res, 429, { error: "Zu viele falsche PIN-Versuche. Bitte später erneut versuchen." });
      }
      if (!/^\d{4,12}$/.test(body.pin || "") ||
        !(await pinMatches(body.pin, profile.pin_hash))) {
        await recordFailure(userId, profile.profile_key);
        return send(res, 403, { error: "Falsche PIN." });
      }
      await clearFailures(userId, profile.profile_key);
      const token = createProfileToken(userId, profile.profile_key);
      setProfileCookie(req, res, token);
      return send(res, 200, {
        profileToken: token,
        profile: { key: profile.profile_key, name: profile.name, hasPin: true }
      });
    }

    if (body.action === "setPin") {
      if (!/^\d{4,12}$/.test(body.pin || "")) {
        return send(res, 400, { error: "Die PIN muss aus 4 bis 12 Ziffern bestehen." });
      }
      if (profile.pin_hash) {
        if (await isLocked(userId, profile.profile_key)) {
          return send(res, 429, { error: "Zu viele falsche PIN-Versuche. Bitte später erneut versuchen." });
        }
        if (!(await pinMatches(body.oldPin, profile.pin_hash))) {
          await recordFailure(userId, profile.profile_key);
          return send(res, 403, { error: "Die bisherige PIN ist falsch." });
        }
      }
      await databaseRequest(
        `tracker_profiles?user_id=eq.${encodeURIComponent(userId)}&profile_key=eq.${profile.profile_key}`,
        {
          method: "PATCH",
          body: { pin_hash: await hashPin(body.pin) },
          prefer: "return=minimal"
        }
      );
      await clearFailures(userId, profile.profile_key);
      const token = createProfileToken(userId, profile.profile_key);
      setProfileCookie(req, res, token);
      return send(res, 200, {
        profileToken: token,
        profile: { key: profile.profile_key, name: profile.name, hasPin: true }
      });
    }

    if (body.action === "rename") {
      if (unlockedProfile !== profile.profile_key) {
        return send(res, 403, { error: "Profil zuerst mit der PIN entsperren." });
      }
      if (typeof body.name !== "string" || !body.name.trim() || body.name.trim().length > 20) {
        return send(res, 400, { error: "Der Profilname muss 1 bis 20 Zeichen lang sein." });
      }
      const name = body.name.trim();
      await databaseRequest(
        `tracker_profiles?user_id=eq.${encodeURIComponent(userId)}&profile_key=eq.${profile.profile_key}`,
        { method: "PATCH", body: { name }, prefer: "return=minimal" }
      );
      return send(res, 200, { profile: { key: profile.profile_key, name, hasPin: true } });
    }

    return send(res, 400, { error: "Unknown profile action" });
  } catch (error) {
    console.error("Profiles API error:", error);
    const status = error.message === "Request body is too large" ? 413 : error.status || 503;
    return send(res, status, { error: error.message });
  }
}
