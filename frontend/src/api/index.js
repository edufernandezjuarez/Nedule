import { apiFetch } from "./client";

const API = "/api";

export const USER_IDS = { Edu: 1, Nicole: 2 };
export const getUserId = (username) => USER_IDS[username] ?? 1;

// ── Lists ──────────────────────────────────────────────────────────────────

export async function fetchLists(userId) {
  const res = await apiFetch(`${API}/lists/${userId}`);
  return res.json();
}

export async function createList(name, owner_id, is_shared) {
  const res = await apiFetch(`${API}/lists`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, owner_id, is_shared }),
  });
  return res.json();
}

export async function deleteList(listId) {
  await apiFetch(`${API}/lists/${listId}`, { method: "DELETE" });
}

// ── Movies in list ─────────────────────────────────────────────────────────

export async function fetchMoviesInList(listId) {
  const res = await apiFetch(`${API}/movies/${listId}`);
  return res.json();
}

export async function addMovieToList(listId, movie, userId) {
  await apiFetch(`${API}/movies/${listId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...movie, added_by: userId }),
  });
}

export async function removeMovieFromList(listId, movieId) {
  await apiFetch(`${API}/movies/${listId}/${movieId}`, { method: "DELETE" });
}

// ── TMDB ───────────────────────────────────────────────────────────────────

export async function fetchTmdbPopular(params) {
  const res = await apiFetch(`${API}/tmdb/popular?${new URLSearchParams(params)}`);
  return res.json();
}

export async function fetchTmdbSearch(q, params) {
  const res = await apiFetch(`${API}/tmdb/search?${new URLSearchParams({ q, ...params })}`);
  return res.json();
}

export async function fetchTmdbDetail(tmdbId, type) {
  const res = await apiFetch(`${API}/tmdb/detail/${tmdbId}?type=${type}`);
  return res.json();
}

export async function fetchGenres() {
  const res = await apiFetch(`${API}/tmdb/genres`);
  return res.json();
}

export async function fetchPerson(personId, page = 1) {
  const res = await apiFetch(`${API}/tmdb/person/${personId}?page=${page}`);
  return res.json();
}

export async function searchPersonByName(name) {
  const res = await apiFetch(`${API}/tmdb/person/search/${encodeURIComponent(name)}`);
  return res.json();
}

export async function searchPeople(q) {
  const res = await apiFetch(`${API}/tmdb/people/search?q=${encodeURIComponent(q)}`);
  return res.json();
}

// ── Reviews ────────────────────────────────────────────────────────────────

export async function fetchReviews(tmdbId, season = null) {
  const url = season !== null ? `${API}/reviews/${tmdbId}?season=${season}` : `${API}/reviews/${tmdbId}`;
  const res = await apiFetch(url);
  return res.json();
}

export async function submitReview(tmdbId, payload) {
  await apiFetch(`${API}/reviews/${tmdbId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload), // payload puede incluir season
  });
}

export async function deleteReview(tmdbId, userId, season = null) {
  const url = season !== null ? `${API}/reviews/${tmdbId}/${userId}?season=${season}` : `${API}/reviews/${tmdbId}/${userId}`;
  await apiFetch(url, { method: "DELETE" });
}
export async function fetchTvSeason(tvId, season) {
  const res = await apiFetch(`${API}/tmdb/tv/${tvId}/season/${season}`);
  return res.json();
}
export async function fetchUserReviews(userId) {
  const res = await apiFetch(`${API}/reviews/user/${userId}`);
  return res.json();
}

// ── Progress ───────────────────────────────────────────────────────────────

export async function fetchProgress(tmdbId, userId) {
  const res = await apiFetch(`${API}/progress/${tmdbId}/${userId}`);
  return res.json();
}

export async function saveProgress(tmdbId, payload) {
  await apiFetch(`${API}/progress/${tmdbId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload), // payload incluye season y episode
  });
}

export async function deleteProgress(movieId, userId) {
  await apiFetch(`${API}/progress/${movieId}/user/${userId}`, { method: "DELETE" });
}

export async function fetchWatching(userId) {
  const res = await apiFetch(`${API}/progress/user/${userId}`);
  return res.json();
}
export async function fetchTvEpisode(tvId, season, ep) {
  const res = await apiFetch(`${API}/tmdb/tv/${tvId}/season/${season}/episode/${ep}`);
  return res.json();
}
// ── Hidden ─────────────────────────────────────────────────────────────────

export async function fetchHidden(userId) {
  const res = await apiFetch(`${API}/hidden/${userId}`);
  return res.json();
}

export async function unhideTitle(userId, tmdbId) {
  await apiFetch(`${API}/hidden/${userId}/${tmdbId}`, { method: "DELETE" });
}

export async function postHidden(payload) {
  await apiFetch(`${API}/hidden`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

// ── Swipe ──────────────────────────────────────────────────────────────────

export async function fetchTmdbSwipe(params) {
  const res = await apiFetch(`${API}/tmdb/swipe?${new URLSearchParams(params)}`);
  return res.json();
}

// ── Watched ────────────────────────────────────────────────────────────────

export async function fetchWatched(userId) {
  const res = await apiFetch(`${API}/watched/${userId}`);
  return res.json();
}

export async function markWatched(payload) {
  const res = await apiFetch(`${API}/watched`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function unmarkWatched(userId, tmdbId) {
  await apiFetch(`${API}/watched/${userId}/${tmdbId}`, { method: "DELETE" });
}

export async function checkWatched(userId, tmdbId) {
  const res = await apiFetch(`${API}/watched/${userId}/check/${tmdbId}`);
  return res.json();
}
export async function markSeriesComplete(userId, tmdbId, { title, year, poster_url, season_episode_counts, genre_ids }) {
  const res = await apiFetch(`${API}/watched/series/complete`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id: userId, tmdb_id: tmdbId, title, year, poster_url, season_episode_counts, genre_ids }),
  });
  return res.json();
}

export async function unmarkSeriesComplete(userId, tmdbId) {
  const res = await apiFetch(`${API}/watched/series/complete/${userId}/${tmdbId}`, {
    method: "DELETE",
  });
  return res.json();
}

export async function checkHidden(userId, tmdbId) {
  const res = await apiFetch(`${API}/hidden/${userId}/check/${tmdbId}`);
  return res.json();
}
