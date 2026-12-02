import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { connection } from "next/server";

export const DATA_DIR = path.join(process.cwd(), "data");
export const UPLOADS_DIR = path.join(process.cwd(), "uploads");
export const CONTENT_FILE = path.join(DATA_DIR, "content.json");

export const DEFAULT_CONTENT = {
  title: "freddie + effy",
  subtitle: "Bristol • Só nós dois contra o caos",
  imageUrl: "",
  letterText:
    "No meio de toda a bagunça, das noites frias, das luzes borradas na chuva e de tudo que o mundo tenta complicar, você sempre foi a única coisa que faz sentido.\n\nDizem que ninguém deveria se entregar assim, sem rede de proteção. Mas bastou um olhar seu para eu saber que não existia volta — e eu não mudaria absolutamente nada.\n\nFica comigo. Em qualquer lugar, em qualquer estação, sempre você.",
  signature: "Sempre seu, até o fim ♥",
  musicUrl: "",
};

export async function readContentFile() {
  try {
    await mkdir(DATA_DIR, { recursive: true });
    const raw = await readFile(CONTENT_FILE, "utf-8");
    return { ...DEFAULT_CONTENT, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_CONTENT };
  }
}

export async function getContent() {
  await connection();
  return readContentFile();
}
