// Shared helpers for DIEHARD's Netlify Functions.
import { getStore } from "@netlify/blobs";

export const TEAMS = new Set("ATL BOS BKN CHA CHI CLE DET IND MIA MIL NYK ORL PHI TOR WAS DAL DEN GSW HOU LAC LAL MEM MIN NOP OKC PHX POR SAC SAS UTA".split(" "));
export const QID = /^(mc|op|dp)\d{1,2}$/;
export const MAX_SCORES = 5000; // scores kept per team for percentile ranking

export const statsStore = () => getStore({ name: "diehard-stats", consistency: "strong" });
export const flagStore = () => getStore({ name: "diehard-flags", consistency: "strong" });

export const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json", ...headers } });

export const empty = () => ({ q: {}, scores: [] });

/** Fold one finished quiz into a team's aggregate: per-question attempts (n), correct (k), and counts per accepted answer (cnt). */
export function fold(agg, attempt) {
  const out = agg && typeof agg === "object" ? agg : empty();
  out.q = out.q || {};
  out.scores = Array.isArray(out.scores) ? out.scores : [];
  for (const x of attempt.ans) {
    const o = out.q[x.q] || (out.q[x.q] = { n: 0, k: 0, cnt: {} });
    o.n++;
    if (x.c) { o.k++; o.cnt[x.a] = (o.cnt[x.a] || 0) + 1; }
  }
  out.scores.push(attempt.ov);
  if (out.scores.length > MAX_SCORES) out.scores = out.scores.slice(-MAX_SCORES);
  return out;
}

/** Validate an attempt posted by the page. Returns a clean object or null. */
export function cleanAttempt(b) {
  if (!b || typeof b !== "object") return null;
  const team = String(b.team || "");
  const ov = Number(b.ov);
  if (!TEAMS.has(team) || !Number.isFinite(ov) || ov < 0 || ov > 100) return null;
  if (!Array.isArray(b.ans) || b.ans.length < 1 || b.ans.length > 10) return null;
  const ans = [];
  for (const x of b.ans) {
    if (!x || typeof x.q !== "string" || !QID.test(x.q)) return null;
    const a = Number.isInteger(x.a) && x.a >= -1 && x.a < 100 ? x.a : -1;
    ans.push({ q: x.q, c: x.c ? 1 : 0, a });
  }
  return { team, ov: Math.round(ov), ans };
}
