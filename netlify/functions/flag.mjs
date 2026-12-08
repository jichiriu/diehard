// POST /api/flag -> a player thinks their answer should have counted.
import { flagStore, json, TEAMS, QID } from "../lib/shared.mjs";

export default async (req) => {
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  let b;
  try { b = await req.json(); } catch { return json({ error: "bad json" }, 400); }
  const team = String(b?.team || "");
  if (!TEAMS.has(team) || typeof b.q !== "string" || !QID.test(b.q)) return json({ error: "invalid flag" }, 400);
  const flag = {
    team, q: b.q,
    question: String(b.question || "").slice(0, 300),
    answer: String(b.answer || "").slice(0, 80),
    t: new Date().toISOString(),
  };
  const key = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  await flagStore().setJSON(key, flag);
  return json({ ok: true });
};

export const config = { path: "/api/flag" };
