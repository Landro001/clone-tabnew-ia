"use client";

import { useActionState, useState } from "react";
import { saveContent } from "../actions";

export default function AdminForm({ initial }) {
  const [state, formAction, isPending] = useActionState(saveContent, null);
  const [preview, setPreview] = useState(initial.imageUrl || "");
  const [signature, setSignature] = useState(initial.signature || "");
  const [fileName, setFileName] = useState("");

  function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setPreview(URL.createObjectURL(file));
  }

  return (
    <div className="admin-grid">
      <form action={formAction} className="panel">
        <div className="mono-tag" style={{ color: "var(--gold)", marginBottom: "1.2rem" }}>
          ✦ parede &amp; fita mixtape
        </div>

        <div className="field">
          <label>1. Nossa Foto (Polaroid 35mm)</label>
          <div className="upload-zone">
            <input name="imageFile" type="file" accept="image/*" onChange={handleFile} />
            <div style={{ fontWeight: 700, marginBottom: 4 }}>
              {fileName ? `Foto selecionada: ${fileName}` : "🎞️ Clique ou arraste uma foto aqui"}
            </div>
            <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>
              JPG, PNG, WEBP ou GIF
            </div>
          </div>
          <input
            name="imageUrl"
            type="url"
            defaultValue={initial.imageUrl?.startsWith("/uploads/") ? "" : initial.imageUrl}
            placeholder="Ou cole o link direto de uma imagem (https://...)"
            onChange={(e) => e.target.value && setPreview(e.target.value)}
          />
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="title">Título (estilo logo skins)</label>
            <input id="title" name="title" type="text" defaultValue={initial.title} />
          </div>
          <div className="field">
            <label htmlFor="subtitle">Frase Manuscrita</label>
            <input id="subtitle" name="subtitle" type="text" defaultValue={initial.subtitle} />
          </div>
        </div>

        <div className="field">
          <label htmlFor="letterText">2. Texto da Carta de Amor</label>
          <textarea id="letterText" name="letterText" required defaultValue={initial.letterText} />
        </div>

        <div className="field">
          <label htmlFor="signature">Assinatura</label>
          <input
            id="signature"
            name="signature"
            type="text"
            defaultValue={initial.signature}
            onChange={(e) => setSignature(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="musicUrl">3. Link da Música (Mixtape de Fundo)</label>
          <input
            id="musicUrl"
            name="musicUrl"
            type="url"
            defaultValue={initial.musicUrl}
            placeholder="YouTube, YouTube Music, .mp3, Spotify ou SoundCloud..."
          />
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem", marginTop: "1.6rem" }}>
          <button
            type="submit"
            name="intent"
            value="view"
            disabled={isPending}
            className="btn"
            style={{ flex: 1 }}
          >
            ♥ salvar e abrir carta (/)
          </button>
          <button type="submit" name="intent" value="stay" disabled={isPending} className="btn btn-ghost">
            {isPending ? "salvando..." : "salvar"}
          </button>
        </div>

        {state?.ok && (
          <p style={{ marginTop: "1rem", color: "var(--cyan)", fontSize: "0.9rem", fontWeight: 600 }}>
            ✓ Carta salva com sucesso!
          </p>
        )}
      </form>

      <aside className="panel">
        <div className="mono-tag" style={{ color: "var(--gold)", marginBottom: "1.2rem" }}>
          ★ prévia da polaroid
        </div>
        <div className="polaroid-preview">
          <div className="polaroid-photo" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
            {preview ? (
              <img src={preview} alt="Prévia da Polaroid" />
            ) : (
              <span style={{ padding: "1.5rem", textAlign: "center", fontSize: "0.85rem", color: "var(--muted)" }}>
                Envie uma foto ao lado para revelá-la nesta Polaroid.
              </span>
            )}
          </div>
          <div className="polaroid-caption">
            <span>{signature || "Sempre seu, até o fim ♥"}</span>
            <span style={{ color: "var(--crimson)" }}>♥</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
