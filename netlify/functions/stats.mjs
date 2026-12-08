// GET /api/stats?team=GSW -> rarity stats and score list for one team.
import { statsStore, json, empty, TEAMS } from "../lib/shared.mjs";

export default async (req) => {
  const team = (new URL(req.url).searchParams.get("team") || "").toUpperCase();
  if (!TEAMS.has(team)) return json({ error: "unknown team" }, 400);
  const data = (await statsStore().get(team, { type: "json" })) || empty();
  return json(data, 200, { "cache-control": "public, max-age=20" });
};

export const config = { path: "/api/stats" };
