import {
  STORE_PHONE_NUMBER,
  buildWhatsAppUrl,
  getDefaultMessage,
  getFavoritesMessage,
  getSingleDressMessage,
} from "../utils/whatsapp";

describe("whatsapp utils", () => {
  test("buildWhatsAppUrl monta a URL com número e mensagem codificada", () => {
    const url = buildWhatsAppUrl("5535998127656", "Olá mundo");
    expect(url).toBe("https://wa.me/5535998127656?text=Ol%C3%A1%20mundo");
  });

  test("getDefaultMessage retorna a mensagem genérica da loja", () => {
    expect(getDefaultMessage()).toMatch(/Iara Noivas/);
  });

  test("getFavoritesMessage lista todos os vestidos favoritados", () => {
    const message = getFavoritesMessage([{ name: "Modernice" }, { name: "Clássico" }]);
    expect(message).toContain("- Modernice");
    expect(message).toContain("- Clássico");
  });

  test("getSingleDressMessage menciona o vestido e o link da página", () => {
    const message = getSingleDressMessage("Modernice", "https://loja.com/collections/x");
    expect(message).toContain("Modernice");
    expect(message).toContain("https://loja.com/collections/x");
  });

  test("mensagens incluem o código do vestido quando existir", () => {
    expect(getSingleDressMessage("Modernice", "https://loja.com", "F0001")).toContain("Modernice (Cód. F0001)");
    expect(getSingleDressMessage("Modernice", "https://loja.com")).not.toContain("Cód.");
    const fav = getFavoritesMessage([{ name: "Modernice", code: "N0001" }, { name: "Clássico" }]);
    expect(fav).toContain("- Modernice (Cód. N0001)");
    expect(fav).toContain("- Clássico\n");
  });

  test("todos os produtos do catálogo têm código único", () => {
    const catalog = require("../data/catalog").default;
    const products = catalog.flatMap((col) => col.products);
    const codes = products.map((p) => p.code);
    expect(codes.every(Boolean)).toBe(true);
    expect(new Set(codes).size).toBe(codes.length);
  });

  test("STORE_PHONE_NUMBER é o número único da loja", () => {
    expect(STORE_PHONE_NUMBER).toBe("5535998127656");
  });
});
