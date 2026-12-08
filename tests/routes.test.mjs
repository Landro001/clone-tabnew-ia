import { describe, expect, inject, it } from "vitest";

describe("Rotas da aplicação", () => {
  const baseUrl = inject("baseUrl");

  it('retorna 200 na home e exibe "Em Construção"', async () => {
    const response = await fetch(`${baseUrl}/`);
    const html = await response.text();
    const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
    const visibleBody = (bodyMatch ? bodyMatch[1] : html).replace(
      /<script\b[^>]*>[\s\S]*?<\/script>/gi,
      "",
    );

    expect(response.status).toBe(200);
    expect(visibleBody).toContain("Em Construção");
  });

  it("retorna 404 para um endereço que não existe", async () => {
    const response = await fetch(`${baseUrl}/endereco-que-nao-existe`);
    await response.body?.cancel();

    expect(response.status).toBe(404);
  });
});
