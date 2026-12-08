// POST /api/attempt -> adds one finished quiz to its team's rarity stats.
import { statsStore, json, fold, cleanAttempt, empty } from "../lib/shared.mjs";

export default async (req) => {
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  let body;
  try { body = await req.json(); } catch { return json({ error: "bad json" }, 400); }
  const att = cleanAttempt(body);
  if (!att) return json({ error: "invalid attempt" }, 400);

  const store = statsStore();
  // Read-modify-write with an ETag check so two quizzes finishing at once don't overwrite each other.
  for (let tries = 0; tries < 6; tries++) {
    const cur = await store.getWithMetadata(att.team, { type: "json" });
    const next = fold(cur ? cur.data : empty(), att);
    const res = cur && cur.etag
      ? await store.setJSON(att.team, next, { onlyIfMatch: cur.etag })
      : await store.setJSON(att.team, next, { onlyIfNew: true });
    if (!res || res.modified !== false) return json({ ok: true });
    await new Promise((r) => setTimeout(r, 40 + Math.random() * 120));
  }
  return json({ error: "busy, try again" }, 503);
};

export const config = { path: "/api/attempt" };
