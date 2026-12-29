import { neon } from "@neondatabase/serverless";

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(body));
}

export default async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return send(res, 405, { error: "Method not allowed" });
  }

  const url = new URL(req.url || "/", `https://${req.headers.host || "localhost"}`);
  const device = (url.searchParams.get("device") || "").trim();
  if (!/^[A-Za-z0-9_-]{16,80}$/.test(device)) {
    return send(res, 400, { error: "Invalid device id" });
  }

  let entry;
  if (req.method === "POST") {
    try {
      entry = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    } catch {
      return send(res, 400, { error: "Invalid JSON body" });
    }

    if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
      return send(res, 400, { error: "Invalid request body" });
    }
    if (typeof entry.id !== "string" || !/^[A-Za-z0-9_-]{1,128}$/.test(entry.id)) {
      return send(res, 400, { error: "Invalid entry id" });
    }
    if (!entry.value || typeof entry.value !== "object" || Array.isArray(entry.value)) {
      return send(res, 400, { error: "Invalid entry value" });
    }
    if (JSON.stringify(entry.value).length > 16_384) {
      return send(res, 413, { error: "Entry is too large" });
    }
  }

  if (!process.env.DATABASE_URL) {
    return send(res, 503, { error: "DATABASE_URL is not configured" });
  }

  try {
    const sql = neon(process.env.DATABASE_URL);
    await sql`
      CREATE TABLE IF NOT EXISTS tracker_state (
        device_id text NOT NULL,
        entry_id text NOT NULL,
        value jsonb NOT NULL,
        updated_at timestamptz NOT NULL DEFAULT now(),
        PRIMARY KEY (device_id, entry_id)
      )
    `;

    if (req.method === "GET") {
      const rows = await sql`
        SELECT entry_id, value
        FROM tracker_state
        WHERE device_id = ${device}
      `;
      const state = Object.fromEntries(rows.map(({ entry_id, value }) => [entry_id, value]));
      return send(res, 200, state);
    }

    await sql`
      INSERT INTO tracker_state (device_id, entry_id, value)
      VALUES (${device}, ${entry.id}, ${JSON.stringify(entry.value)}::jsonb)
      ON CONFLICT (device_id, entry_id)
      DO UPDATE SET value = EXCLUDED.value, updated_at = now()
    `;
    return send(res, 200, { ok: true });
  } catch (error) {
    console.error("tracker_state API error:", error);
    return send(res, 500, { error: "Database error" });
  }
}
