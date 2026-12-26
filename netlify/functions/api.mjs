import { getStore } from "@netlify/blobs";
export const config = { path: "/api" };
export default async (req) => {
  const db = getStore({ name: "rental", consistency: "strong" });
  if (req.method === "POST") {
    let d;
    try { d = await req.json(); } catch { return new Response("", { status: 400 }); }
    if (!process.env.ADMIN_CODE || d.code !== process.env.ADMIN_CODE) return new Response("", { status: 401 });
    if (d.data) await db.setJSON("site", d.data);
  }
  return Response.json((await db.get("site", { type: "json" })) || {});
};
