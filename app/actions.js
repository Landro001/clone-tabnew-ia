"use server";

import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { CONTENT_FILE, DATA_DIR, UPLOADS_DIR, readContentFile } from "../lib/content";

export async function saveContent(_prevState, formData) {
  await mkdir(DATA_DIR, { recursive: true });
  await mkdir(UPLOADS_DIR, { recursive: true });

  const current = await readContentFile();
  const file = formData.get("imageFile");
  const typedUrl = String(formData.get("imageUrl") || "").trim();

  let imageUrl = current.imageUrl;

  if (file && typeof file === "object" && file.size > 0) {
    const ext = path.extname(file.name) || ".jpg";
    const filename = `couple_${Date.now()}${ext}`;

    const existing = await readdir(UPLOADS_DIR);
    await Promise.all(
      existing
        .filter((f) => f.startsWith("couple_"))
        .map((f) => rm(path.join(UPLOADS_DIR, f), { force: true }))
    );

    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(path.join(UPLOADS_DIR, filename), buffer);
    imageUrl = `/uploads/${filename}`;
  } else if (typedUrl) {
    imageUrl = typedUrl;
  }

  const next = {
    title: String(formData.get("title") || "").trim() || "freddie + effy",
    subtitle:
      String(formData.get("subtitle") || "").trim() ||
      "Bristol • Só nós dois contra o caos",
    letterText: String(formData.get("letterText") || ""),
    signature:
      String(formData.get("signature") || "").trim() || "Sempre seu, até o fim ♥",
    musicUrl: String(formData.get("musicUrl") || "").trim(),
    imageUrl,
    updatedAt: Math.floor(Date.now() / 1000),
  };

  await writeFile(CONTENT_FILE, JSON.stringify(next, null, 2), "utf-8");
  revalidatePath("/");
  revalidatePath("/admin");

  if (formData.get("intent") === "view") {
    redirect("/");
  }

  return { ok: true, savedAt: Date.now() };
}
