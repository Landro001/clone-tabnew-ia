import { readFile } from "node:fs/promises";
import path from "node:path";
import { UPLOADS_DIR } from "../../../lib/content";

const MIME = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
};

export async function GET(_req, { params }) {
  const { name } = await params;
  const safe = path.basename(name);
  try {
    const data = await readFile(path.join(UPLOADS_DIR, safe));
    const ext = path.extname(safe).toLowerCase();
    return new Response(data, {
      headers: { "Content-Type": MIME[ext] || "application/octet-stream" },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
