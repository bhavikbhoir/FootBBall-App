const API_BASE = import.meta.env.VITE_API_BASE;
const API_KEY = import.meta.env.VITE_API_GW_KEY;

const cache = {};
const CACHE_TTL = 15 * 60 * 1000;

async function apiFetch(params) {
  const qs = new URLSearchParams(params).toString();
  const url = `${API_BASE}/proxy/football?${qs}`;
  const now = Date.now();
  if (cache[url] && now - cache[url].ts < CACHE_TTL) return cache[url].data;

  const res = await fetch(url, { headers: { 'x-api-key': API_KEY } });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  const data = await res.json();
  cache[url] = { data, ts: now };
  return data;
}

export async function fetchStandings(leagueCode) {
  const data = await apiFetch({ type: 'standings', league: leagueCode });
  return {
    table: data.standings?.[0]?.table || [],
    matchday: data.season?.currentMatchday,
  };
}

export async function fetchScorers(leagueCode, limit = 10) {
  const data = await apiFetch({ type: 'scorers', league: leagueCode });
  return (data.scorers || []).slice(0, limit);
}

export async function fetchMatches(leagueCode, matchday) {
  const data = await apiFetch({ type: 'competition-matches', league: leagueCode, matchday });
  return data.matches || [];
}
