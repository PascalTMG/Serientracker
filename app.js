import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import authHandler from "./api/auth.js";
import postersHandler from "./api/posters.js";
import profilesHandler from "./api/profiles.js";
import stateHandler from "./api/state.js";

const publicDirectory = path.join(path.dirname(fileURLToPath(import.meta.url)), "public");
const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml"
};

function send(res, status, message) {
  res.statusCode = status;
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.end(message);
}

export default async function handler(req, res) {
  const url = new URL(req.url || "/", `https://${req.headers.host || "localhost"}`);
  const apiPath = url.pathname.replace(/\/+$/, "") || "/";
  if (apiPath === "/api/auth") return authHandler(req, res);
  if (apiPath === "/api/profiles") return profilesHandler(req, res);
  if (apiPath === "/api/state") return stateHandler(req, res);
  if (apiPath === "/api/posters") return postersHandler(req, res);

  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return send(res, 405, "Method not allowed");
  }

  let requestedPath;
  try {
    requestedPath = decodeURIComponent(url.pathname);
  } catch {
    return send(res, 400, "Invalid path");
  }

  const relativePath = requestedPath === "/" ? "index.html" : requestedPath.replace(/^\/+/, "");
  const filePath = path.resolve(publicDirectory, relativePath);
  const relativeToPublic = path.relative(publicDirectory, filePath);
  if (relativeToPublic.startsWith("..") || path.isAbsolute(relativeToPublic)) {
    return send(res, 404, "Not found");
  }

  let content;
  try {
    content = await readFile(filePath);
  } catch (error) {
    if (error.code === "ENOENT" || error.code === "EISDIR") {
      return send(res, 404, "Not found");
    }
    console.error("Static file error:", error);
    return send(res, 500, "Unable to read file");
  }

  res.statusCode = 200;
  res.setHeader("Content-Type", contentTypes[path.extname(filePath)] || "application/octet-stream");
  res.setHeader("Content-Length", content.length);
  res.setHeader("Cache-Control", "public, max-age=0, must-revalidate");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.end(req.method === "HEAD" ? undefined : content);
}
