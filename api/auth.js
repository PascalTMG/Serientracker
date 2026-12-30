import {
  authenticatedUser,
  clearSessionCookies,
  configuration,
  parseBody,
  profileTokenForRequest,
  readCookies,
  send
} from "./supabase.js";

async function requestAuth(url, anonKey, path, method, body, accessToken) {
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

function sessionCookies(req, res, session) {
  const secure = process.env.VERCEL === "1" || req.headers["x-forwarded-proto"] === "https";
  const flags = `Path=/; HttpOnly; SameSite=Lax${secure ? "; Secure" : ""}`;
  const accessAge = Math.max(60, Math.min(Number(session.expires_in) || 3600, 86_400));
  res.setHeader("Set-Cookie", [
    `tracker_access=${encodeURIComponent(session.access_token)}; ${flags}; Max-Age=${accessAge}`,
    `tracker_refresh=${encodeURIComponent(session.refresh_token)}; ${flags}; Max-Age=2592000`
  ]);
}

export default async function handler(req, res) {
  if (req.method === "GET") {
    try {
      const auth = await authenticatedUser(req, res);
      if (!auth) return send(res, 401, { error: "Sign in required" });
      return send(res, 200, {
        user: { id: auth.user.id, email: auth.user.email },
        activeProfile: profileTokenForRequest(req, auth.user.id)
      });
    } catch (error) {
      console.error("Auth session error:", error);
      return send(res, 503, { error: error.message });
    }
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return send(res, 405, { error: "Method not allowed" });
  }

  try {
    const body = await parseBody(req);
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return send(res, 400, { error: "Invalid request body" });
    }
    const { url, anonKey } = configuration();

    if (body.action === "logout") {
      const accessToken = readCookies(req).tracker_access;
      if (accessToken) {
        try {
          await requestAuth(url, anonKey, "logout", "POST", undefined, accessToken);
        } catch (error) {
          console.error("Supabase logout revocation failed:", error);
        }
      }
      clearSessionCookies(req, res);
      return send(res, 200, { ok: true });
    }

    if (body.action !== "signIn" && body.action !== "signUp") {
      return send(res, 400, { error: "Unknown authentication action" });
    }
    if (typeof body.email !== "string" || typeof body.password !== "string" ||
      body.email.length > 254 || body.password.length < 8 || body.password.length > 128) {
      return send(res, 400, { error: "Enter a valid email and a password of at least 8 characters" });
    }

    const path = body.action === "signIn" ? "token?grant_type=password" : "signup";
    const result = await requestAuth(url, anonKey, path, "POST", {
      email: body.email.trim(),
      password: body.password
    });
    if (!result.response.ok) {
      return send(res, result.response.status, {
        error: result.data.msg || result.data.message || result.data.error_description || "Authentication failed"
      });
    }
    if (!result.data.access_token || !result.data.refresh_token) {
      return send(res, 200, { confirmationRequired: true });
    }

    sessionCookies(req, res, result.data);
    return send(res, 200, { user: { id: result.data.user.id, email: result.data.user.email } });
  } catch (error) {
    console.error("Authentication API error:", error);
    return send(res, error.message === "Request body is too large" ? 413 : 503, { error: error.message });
  }
}
