import { createHmac, timingSafeEqual } from "node:crypto";

export function configuration() {
  const url = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL)?.replace(/\/+$/, "");
  const anonKey = process.env.SUPABASE_ANON_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
  if (!url || !anonKey || !serviceKey) {
    throw new Error("Supabase URL, public key and server-side service/secret key are required");
  }
  return { url, anonKey, serviceKey };
}

export function send(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

export function appendCookies(res, cookies) {
  const current = res.getHeader?.("Set-Cookie");
  const existing = Array.isArray(current) ? current : current ? [current] : [];
  res.setHeader("Set-Cookie", [...existing, ...cookies]);
}

export function readCookies(req) {
  return Object.fromEntries((req.headers.cookie || "").split(";").map(part => {
    const separator = part.indexOf("=");
    if (separator < 0) return ["", ""];
    const name = part.slice(0, separator).trim();
    try {
      return [name, decodeURIComponent(part.slice(separator + 1).trim())];
    } catch {
      return [name, ""];
    }
  }).filter(([name]) => name));
}

export function clearSessionCookies(req, res) {
  const secure = process.env.VERCEL === "1" || req.headers["x-forwarded-proto"] === "https";
  const flags = `Path=/; HttpOnly; SameSite=Lax${secure ? "; Secure" : ""}; Max-Age=0`;
  res.setHeader("Set-Cookie", [
    `tracker_access=; ${flags}`,
    `tracker_refresh=; ${flags}`,
    `tracker_profile=; ${flags}`
  ]);
}

export function setProfileCookie(req, res, token) {
  const secure = process.env.VERCEL === "1" || req.headers["x-forwarded-proto"] === "https";
  const flags = `Path=/; HttpOnly; SameSite=Lax${secure ? "; Secure" : ""}; Max-Age=2592000`;
  appendCookies(res, [`tracker_profile=${encodeURIComponent(token)}; ${flags}`]);
}

export function clearProfileCookie(req, res) {
  const secure = process.env.VERCEL === "1" || req.headers["x-forwarded-proto"] === "https";
  const flags = `Path=/; HttpOnly; SameSite=Lax${secure ? "; Secure" : ""}; Max-Age=0`;
  appendCookies(res, [`tracker_profile=; ${flags}`]);
}

export function profileTokenForRequest(req, userId) {
  const cookies = readCookies(req);
  const token = req.headers["x-profile-token"] || cookies.tracker_profile;
  return verifyProfileToken(token, userId);
}

function writeSessionCookies(req, res, session) {
  const secure = process.env.VERCEL === "1" || req.headers["x-forwarded-proto"] === "https";
  const flags = `Path=/; HttpOnly; SameSite=Lax${secure ? "; Secure" : ""}`;
  const accessAge = Math.max(60, Math.min(Number(session.expires_in) || 3600, 86_400));
  appendCookies(res, [
    `tracker_access=${encodeURIComponent(session.access_token)}; ${flags}; Max-Age=${accessAge}`,
    `tracker_refresh=${encodeURIComponent(session.refresh_token)}; ${flags}; Max-Age=2592000`
  ]);
}

async function authRequest(url, anonKey, path, { method = "GET", body, accessToken } = {}) {
  const response = await fetch(`${url}/auth/v1/${path}`, {
    method,
    headers: {
      apikey: anonKey,
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...(body ? { "Content-Type": "application/json" } : {})
    },
    ...(body ? { body: JSON.stringify(body) } : {})
  });
  const data = await response.json().catch(() => ({}));
  return { response, data };
}

export async function authenticatedUser(req, res) {
  const { url, anonKey } = configuration();
  const cookies = readCookies(req);
  let accessToken = cookies.tracker_access;
  if (accessToken) {
    const result = await authRequest(url, anonKey, "user", { accessToken });
    if (result.response.ok && result.data.id) {
      return { user: result.data, accessToken };
    }
  }

  if (cookies.tracker_refresh) {
    const refreshed = await authRequest(url, anonKey, "token?grant_type=refresh_token", {
      method: "POST",
      body: { refresh_token: cookies.tracker_refresh }
    });
    if (refreshed.response.ok && refreshed.data.access_token && refreshed.data.user?.id) {
      writeSessionCookies(req, res, refreshed.data);
      accessToken = refreshed.data.access_token;
      return { user: refreshed.data.user, accessToken };
    }
  }

  return null;
}

export async function databaseRequest(path, { method = "GET", body, prefer } = {}) {
  const { url, serviceKey } = configuration();
  const response = await fetch(`${url}/rest/v1/${path}`, {
    method,
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
      ...(prefer ? { Prefer: prefer } : {})
    },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {})
  });
  const text = await response.text();
  let data;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }
  if (!response.ok) {
    const detail = typeof data?.message === "string" ? data.message : `Supabase returned ${response.status}`;
    const error = new Error(detail);
    error.status = response.status;
    throw error;
  }
  return data;
}

export function createProfileToken(userId, profileKey) {
  const { serviceKey } = configuration();
  const payload = Buffer.from(JSON.stringify({
    userId,
    profileKey,
    exp: Math.floor(Date.now() / 1000) + 30 * 24 * 60 * 60
  })).toString("base64url");
  const signature = createHmac("sha256", serviceKey).update(payload).digest("base64url");
  return `${payload}.${signature}`;
}

export function verifyProfileToken(token, userId) {
  if (typeof token !== "string") return null;
  const [payload, signature, ...rest] = token.split(".");
  if (!payload || !signature || rest.length) return null;
  const { serviceKey } = configuration();
  const expected = createHmac("sha256", serviceKey).update(payload).digest();
  let actual;
  try {
    actual = Buffer.from(signature, "base64url");
  } catch {
    return null;
  }
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return null;
  try {
    const decoded = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (decoded.userId !== userId || decoded.exp <= Date.now() / 1000 ||
      !/^p[1-4]$/.test(decoded.profileKey)) return null;
    return decoded.profileKey;
  } catch {
    return null;
  }
}

export async function parseBody(req) {
  if (req.body && typeof req.body === "object") {
    if (JSON.stringify(req.body).length > 1_048_576) throw new Error("Request body is too large");
    return req.body;
  }
  if (typeof req.body === "string") {
    if (req.body.length > 1_048_576) throw new Error("Request body is too large");
    try {
      return JSON.parse(req.body);
    } catch {
      return null;
    }
  }
  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 1_048_576) throw new Error("Request body is too large");
  }
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
