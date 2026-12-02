import Link from "next/link";
import { getContent } from "../lib/content";
import Stage from "./stage";

export async function generateMetadata() {
  const { title } = await getContent();
  return { title };
}

export default async function HomePage() {
  const content = await getContent();

  return (
    <>
      <div className="skins-scene" aria-hidden="true">
        <div className="bokeh-layer" />
        <div className="bristol-horizon">
          <svg viewBox="0 0 1440 240" preserveAspectRatio="none">
            <path
              fill="#091017"
              d="M0,185 Q220,145 430,175 L465,112 L482,112 L492,172 Q720,198 948,172 L958,112 L975,112 L1010,175 Q1220,142 1440,182 L1440,240 L0,240 Z"
            />
            <path
              stroke="#122230"
              strokeWidth="2"
              fill="none"
              d="M340,172 Q410,152 473,115 Q720,178 966,115 Q1030,152 1100,172"
            />
            <line x1="468" y1="158" x2="972" y2="158" stroke="#152838" strokeWidth="2.5" />
          </svg>
        </div>
      </div>

      <div className="film-grain" aria-hidden="true" />

      <Stage title={content.title} musicUrl={content.musicUrl}>
        <header style={{ textAlign: "center", marginBottom: "2.2rem" }}>
          <div className="mono-tag" style={{ marginBottom: "0.3rem" }}>
            skins • bristol nights
          </div>
          <h1
            className="skins-logo"
            style={{ fontSize: "clamp(3rem, 9vw, 5.2rem)", lineHeight: 0.95 }}
          >
            {content.title}
          </h1>
          <div className="hand-sub" style={{ marginTop: "0.25rem" }}>
            {content.subtitle}
          </div>
        </header>

        <section className="collage-board" aria-label="Carta de Amor">
          <div className="polaroid-card">
            <div className="tape tape-tl" />
            <div className="tape tape-tr" />
            <div className="polaroid-photo">
              {content.imageUrl ? (
                <img src={content.imageUrl} alt="Nossa foto" />
              ) : (
                <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
                  <rect width="400" height="500" fill="#0d1b26" />
                  <circle cx="202" cy="242" r="115" fill="rgba(243,181,98,0.22)" />
                  <circle cx="160" cy="298" r="22" fill="#06080c" />
                  <path d="M118,500 C122,395 140,334 166,334 C192,334 202,388 205,500 Z" fill="#06080c" />
                  <circle cx="238" cy="310" r="20" fill="#06080c" />
                  <path d="M196,500 C202,398 216,344 240,344 C264,344 278,402 282,500 Z" fill="#06080c" />
                </svg>
              )}
              <div className="film-date">&apos;09 • 35MM</div>
            </div>
            <div className="polaroid-caption">
              <span>nós dois, sem filtro</span>
              <span style={{ color: "var(--crimson)" }}>♥</span>
            </div>
          </div>

          <article className="letter-sheet">
            <div className="cutout-strip">no one breaks my heart • só você</div>
            <div className="letter-body">{content.letterText}</div>
            <div className="ink-divider" />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "0.75rem", flexWrap: "wrap" }}>
              <div className="hand-sub">{content.signature}</div>
              <div className="mono-tag" style={{ opacity: 0.45, fontSize: "0.7rem" }}>
                freddie&apos;s shed • bristol
              </div>
            </div>
          </article>
        </section>
      </Stage>

      <Link href="/admin" className="corner-link">
        ✎ /admin
      </Link>
    </>
  );
}
