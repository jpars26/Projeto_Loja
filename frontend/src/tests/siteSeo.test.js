import {
  INDEXABLE_PATHS,
  PRERENDER_PATHS,
  SITE_URL,
  getJsonLd,
  getLlmsTxt,
  getSeo,
  getSitemapXml,
} from "../seo/siteSeo";
import describeProduct from "../utils/describeProduct";

describe("SEO do site", () => {
  test("cada página indexável tem título, descrição e canonical próprios", () => {
    const pages = INDEXABLE_PATHS.map(getSeo);

    ["title", "description", "canonical"].forEach((field) => {
      expect(new Set(pages.map((page) => page[field])).size).toBe(pages.length);
    });
    pages.forEach((page) => {
      expect(page.noindex).toBeUndefined();
      expect(page.description.length).toBeLessThanOrEqual(165);
      // O Google corta títulos a partir de ~60 caracteres no resultado da busca.
      expect(page.title.length).toBeLessThanOrEqual(60);
    });
  });

  test("a página por id de coleção aponta o canonical para a categoria", () => {
    expect(getSeo("/collections/festa-madrinhas").canonical).toBe(`${SITE_URL}/collections/festa`);
  });

  test("favoritos e páginas desconhecidas não são indexados", () => {
    expect(getSeo("/moodboard").noindex).toBe(true);
    expect(getSeo("/nao-existe").noindex).toBe(true);
    expect(PRERENDER_PATHS).toContain("/moodboard");
    expect(getSitemapXml()).not.toContain("moodboard");
  });

  test("sitemap lista todas as páginas indexáveis", () => {
    const sitemap = getSitemapXml();
    INDEXABLE_PATHS.forEach((path) => expect(sitemap).toContain(`<loc>${SITE_URL}${path}</loc>`));
  });

  test("dados estruturados têm a loja em todas as páginas e o FAQ só no contato", () => {
    const types = (path) => getJsonLd(path)["@graph"].map((item) => item["@type"]);
    expect(types("/")).toContain("ClothingStore");
    expect(types("/")).not.toContain("FAQPage");
    expect(types("/contact")).toEqual(expect.arrayContaining(["ClothingStore", "FAQPage", "BreadcrumbList"]));
  });

  test("llms.txt traz endereço, telefone e coleções", () => {
    const text = getLlmsTxt();
    expect(text).toContain("Pouso Alegre");
    expect(text).toContain("+55 35 99812-7656");
    expect(text).toContain(`${SITE_URL}/collections/noivas`);
  });

  test("fotos de noiva ganham texto alternativo descritivo", () => {
    expect(describeProduct({ id: "vestidos-noiva-p1", name: "Modelo 01", model: "evase" })).toBe(
      "Vestido de noiva evasê - Modelo 01"
    );
    expect(describeProduct({ id: "festa-p1", name: "Azul Longo" })).toBe("Azul Longo");
  });

  test("anuncia o aluguel de vestidos de festa e ternos, mas não de vestidos de noiva", () => {
    ["/collections/festa", "/collections/ternos"].forEach((path) => {
      const { title, description, heading } = getSeo(path);
      [title, description, heading].forEach((text) => expect(text.toLowerCase()).toContain("aluguel"));
    });
    const noivas = getSeo("/collections/noivas");
    expect(`${noivas.title} ${noivas.description} ${noivas.heading} ${noivas.intro}`.toLowerCase()).not.toContain(
      "aluguel"
    );
    expect(getSeo("/").title.toLowerCase()).toContain("aluguel");
  });

  test("o FAQ da página de contato responde sobre o aluguel", () => {
    const faqPage = getJsonLd("/contact")["@graph"].find((item) => item["@type"] === "FAQPage");
    expect(faqPage.mainEntity.some((question) => /alugam/i.test(question.name))).toBe(true);
  });
});
