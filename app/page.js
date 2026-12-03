import { Suspense } from "react";
import { prefetchDNS } from "react-dom";
import ConfettiBurst from "./confetti-burst";

export const dynamic = "force-dynamic";

const TABNEWS_ORIGIN = 'https://www.tabnews.com.br'
const TABNEWS_CONTENTS_API = `${TABNEWS_ORIGIN}/api/v1/contents?page=1&per_page=1&strategy=new`;

const numberFormatter = new Intl.NumberFormat("pt-BR");

async function getTotalPublishedContents() {
  try {
    const response = await fetch(TABNEWS_CONTENTS_API, {
      cache: "no-store",
      headers: {
        Accept: "application/json",
      },
      signal: AbortSignal.timeout(4000),
    });

    const totalRows = response.ok
      ? response.headers.get("x-pagination-total-rows")
      : null;

    await response.body?.cancel();

    if (!totalRows) {
      return null;
    }

    const parsedTotal = Number.parseInt(totalRows, 10);
    return Number.isNaN(parsedTotal) ? null : parsedTotal;
  } catch {
    return null;
  }
}

async function PublishedContentsValue() {
  const totalContents = await getTotalPublishedContents();
  const formattedTotal =
    totalContents !== null ? numberFormatter.format(totalContents) : null;

  return (
    <strong className="stats-value">
      {formattedTotal ?? "Indisponível no momento"}
    </strong>
  );
}

const statsFallback = (
  <strong className="stats-value" aria-busy="true">
    <span
      className="stats-skeleton"
      role="status"
      aria-label="Carregando total de conteúdos"
    />
  </strong>
);

export default function HomePage() {
  prefetchDNS(TABNEWS_ORIGIN);

  return (
    <main className="construction-page">
      <ConfettiBurst />

      <section className="construction-card" aria-labelledby="page-title">
        <div className="status-badge">
          <span className="status-dot" aria-hidden="true" />
          {["Em Construção"].map((label) => (
            <span>{label}</span>
          ))}
        </div>

        <h1 id="page-title" className="construction-title">
          Em Construção
        </h1>

        <p className="construction-message">
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto
        </p>

        <div className="stats-box" aria-live="polite">
          <span className="stats-label">
            Total de conteúdos publicados no TabNews
          </span>
          <Suspense fallback={statsFallback}>
            <PublishedContentsValue />
          </Suspense>
          <span className="stats-hint">
            Atualizado em tempo real via API pública a cada acesso
          </span>
        </div>

        <a
          href={TABNEWS_ORIGIN}
          target="_blank"
          rel="noopener noreferrer"
          className="official-link"
        >
          Acessar o TabNews oficial
          <span aria-hidden="true">↗</span>
        </a>
      </section>
    </main>
  );
}
