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
  const personId = url.searchParams.get("personId");
  const mediaId = url.searchParams.get("id");
  const query = (url.searchParams.get("query") || "").trim();
  const year = url.searchParams.get("year");

  if (kind === "details") {
    const mediaType = url.searchParams.get("mediaType");
    const season = url.searchParams.get("season");
    if (!/^\d{1,12}$/.test(mediaId || "") ||
        (mediaType !== "movie" && mediaType !== "tv") ||
        (season !== null && (mediaType !== "tv" || !/^\d{1,2}$/.test(season)))) {
      return send(res, 400, { error: "Invalid media id or type" });
    }
    return loadDetails(mediaType, mediaId, season, res);
  }

  if (kind === "credits") {
    if (!/^\d{1,12}$/.test(personId || "")) {
      return send(res, 400, { error: "Invalid person id" });
    }
    return loadCredits(personId, res);
  }

  if (kind === "person") {
    if (!query || query.length > 120) {
      return send(res, 400, { error: "Invalid search query" });
    }
    return searchPeople(query, res);
  }

  const mediaKind = kind === "tv" ? "tv" : kind === "movie" ? "movie" : null;
  if (!mediaKind) {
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

  const tmdbUrl = new URL(`https://api.themoviedb.org/3/search/${mediaKind}`);
  tmdbUrl.searchParams.set("query", query);
  tmdbUrl.searchParams.set("language", "de-DE");
  tmdbUrl.searchParams.set("include_adult", "false");
  if (year) tmdbUrl.searchParams.set(mediaKind === "tv" ? "first_air_date_year" : "year", year);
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
      .map(result => ({
        id: result.id,
        title: result.title || result.name || "",
        originalTitle: result.original_title || result.original_name || "",
        posterPath: validPosterPath(result.poster_path),
        genreIds: Array.isArray(result.genre_ids) ? result.genre_ids : []
      }));

    res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate=604800");
    return send(res, 200, { results });
  } catch (error) {
    console.error("TMDb search request failed:", error.name || "Error");
    return send(res, 502, { error: "TMDb search failed" });
  }
}

async function tmdb(path, params = {}) {
  const tmdbUrl = new URL(`https://api.themoviedb.org/3/${path}`);
  for (const [key, value] of Object.entries(params)) tmdbUrl.searchParams.set(key, value);
  const readToken = process.env.TMDB_READ_ACCESS_TOKEN;
  if (!readToken) tmdbUrl.searchParams.set("api_key", process.env.TMDB_API_KEY);
  const response = await fetch(tmdbUrl, {
    headers: readToken ? { Authorization: `Bearer ${readToken}` } : {}
  });
  if (!response.ok) throw new Error(`TMDb status ${response.status}`);
  return response.json();
}

async function searchPeople(query, res) {
  if (!process.env.TMDB_READ_ACCESS_TOKEN && !process.env.TMDB_API_KEY) {
    return send(res, 503, { error: "TMDb credentials are not configured" });
  }
  try {
    const payload = await tmdb("search/person", { query, language: "de-DE", include_adult: "false" });
    const results = (Array.isArray(payload.results) ? payload.results : [])
      .slice(0, 8)
      .map(person => ({
        id: person.id,
        name: person.name || "",
        department: person.known_for_department || "",
        profilePath: validPosterPath(person.profile_path)
      }));
    res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate=604800");
    return send(res, 200, { results });
  } catch (error) {
    console.error("TMDb person search failed:", error.name || "Error");
    return send(res, 502, { error: "TMDb person search failed" });
  }
}

async function loadDetails(mediaType, mediaId, season, res) {
  if (!process.env.TMDB_READ_ACCESS_TOKEN && !process.env.TMDB_API_KEY) {
    return send(res, 503, { error: "TMDb credentials are not configured" });
  }
  try {
    const parent = await tmdb(`${mediaType}/${mediaId}`, { language: "de-DE", append_to_response: "external_ids" });
    const detail = season === null
      ? parent
      : await tmdb(`tv/${mediaId}/season/${season}`, { language: "de-DE" });
    res.setHeader("Cache-Control", "public, s-maxage=2592000, stale-while-revalidate=604800");
    return send(res, 200, {
      id: parent.id,
      title: parent.title || parent.name || "",
      originalTitle: parent.original_title || parent.original_name || "",
      posterPath: validPosterPath(detail.poster_path) || validPosterPath(parent.poster_path),
      releaseDate: detail.release_date || detail.first_air_date || parent.release_date || parent.first_air_date || "",
      imdbId: /^tt\d{7,10}$/.test(parent.external_ids?.imdb_id || parent.imdb_id || "")
        ? parent.external_ids?.imdb_id || parent.imdb_id
        : "",
      genres: Array.isArray(detail.genres) ? detail.genres
        .filter(genre => Number.isInteger(genre.id) && typeof genre.name === "string")
        .map(genre => ({ id: genre.id, name: genre.name }))
        : Array.isArray(parent.genres) ? parent.genres
          .filter(genre => Number.isInteger(genre.id) && typeof genre.name === "string")
          .map(genre => ({ id: genre.id, name: genre.name }))
          : []
    });
  } catch (error) {
    console.error("TMDb media details request failed:", error.name || "Error");
    return send(res, 502, { error: "TMDb media details request failed" });
  }
}

async function loadCredits(personId, res) {
  if (!process.env.TMDB_READ_ACCESS_TOKEN && !process.env.TMDB_API_KEY) {
    return send(res, 503, { error: "TMDb credentials are not configured" });
  }
  try {
    const payload = await tmdb(`person/${personId}/combined_credits`, { language: "de-DE" });
    const entries = [
      ...(Array.isArray(payload.cast) ? payload.cast.map(item => ({ ...item, role: "Schauspiel" })) : []),
      ...(Array.isArray(payload.crew) ? payload.crew.map(item => ({
        ...item,
        role: item.job || item.department || "Crew"
      })) : [])
    ].map(item => ({
      title: item.title || item.name || "",
      originalTitle: item.original_title || item.original_name || "",
      mediaType: item.media_type,
      role: item.role,
      year: (item.release_date || item.first_air_date || "").slice(0, 4)
    })).filter(item => item.title && (item.mediaType === "movie" || item.mediaType === "tv"));
    res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate=604800");
    return send(res, 200, { credits: entries });
  } catch (error) {
    console.error("TMDb credits request failed:", error.name || "Error");
    return send(res, 502, { error: "TMDb credits request failed" });
  }
}

function validPosterPath(value) {
  return typeof value === "string" && /^\/[A-Za-z0-9._/-]+$/.test(value) && !value.includes("..")
    ? value
    : "";
}
