function send(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(body));
}

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return send(res, 405, { error: "Method not allowed" });
  }

  const url = new URL(req.url || "/", `https://${req.headers.host || "localhost"}`);
  const kind = url.searchParams.get("kind");
  const query = (url.searchParams.get("query") || "").trim();
  const year = url.searchParams.get("year");

  if (kind !== "movie" && kind !== "tv") {
    return send(res, 400, { error: "Invalid media type" });
  }
  if (!query || query.length > 120) {
    return send(res, 400, { error: "Invalid search query" });
  }
  if (year && !/^(18|19|20|21)\d{2}$/.test(year)) {
    return send(res, 400, { error: "Invalid release year" });
  }

  const readToken = process.env.TMDB_READ_ACCESS_TOKEN;
  const apiKey = process.env.TMDB_API_KEY;
  if (!readToken && !apiKey) {
    return send(res, 503, { error: "TMDb credentials are not configured" });
  }

  const tmdbUrl = new URL(`https://api.themoviedb.org/3/search/${kind}`);
  tmdbUrl.searchParams.set("query", query);
  tmdbUrl.searchParams.set("language", "de-DE");
  tmdbUrl.searchParams.set("include_adult", "false");
  if (year) tmdbUrl.searchParams.set(kind === "tv" ? "first_air_date_year" : "year", year);
  if (!readToken) tmdbUrl.searchParams.set("api_key", apiKey);

  try {
    const response = await fetch(tmdbUrl, {
      headers: readToken ? { Authorization: `Bearer ${readToken}` } : {}
    });
    if (!response.ok) {
      console.error("TMDb search returned status:", response.status);
      return send(res, 502, { error: "TMDb search failed" });
    }

    const payload = await response.json();
    const results = (Array.isArray(payload.results) ? payload.results : [])
      .slice(0, 20)
      .filter(result =>
        typeof result.poster_path === "string" &&
        /^\/[A-Za-z0-9._/-]+$/.test(result.poster_path) &&
        !result.poster_path.includes("..")
      )
      .map(result => ({
        title: result.title || result.name || "",
        originalTitle: result.original_title || result.original_name || "",
        posterPath: result.poster_path
      }));

    res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate=604800");
    return send(res, 200, { results });
  } catch (error) {
    console.error("TMDb search request failed:", error.name || "Error");
    return send(res, 502, { error: "TMDb search failed" });
  }
}
