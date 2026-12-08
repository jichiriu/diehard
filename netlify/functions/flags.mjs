// GET /api/flags?key=YOUR_FLAGS_KEY -> every flagged answer, newest first. Set FLAGS_KEY in Netlify's environment variables.
import { flagStore, json } from "../lib/shared.mjs";

export default async (req) => {
  const secret = Netlify.env.get("FLAGS_KEY");
  const key = new URL(req.url).searchParams.get("key");
  if (!secret || key !== secret) return json({ error: "not allowed" }, 401);
  const store = flagStore();
  const { blobs } = await store.list();
  const items = await Promise.all(blobs.map(async (b) => ({ id: b.key, ...(await store.get(b.key, { type: "json" })) })));
  items.sort((a, b) => (a.t < b.t ? 1 : -1));
  return json(items);
};

export const config = { path: "/api/flags" };
