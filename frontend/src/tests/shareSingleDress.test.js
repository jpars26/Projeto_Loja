import { buildDressShareUrl } from "../utils/shareSingleDress";

describe("buildDressShareUrl", () => {
  test("adiciona o código do vestido no filtro da URL e tira cor/modelo", () => {
    const url = buildDressShareUrl("F0065", "https://loja.com/collections/festa?cor=verde&modelo=sereia");
    expect(url).toBe("https://loja.com/collections/festa?codigo=F0065");
  });

  test("troca um código anterior pelo novo", () => {
    expect(buildDressShareUrl("F0001", "https://loja.com/collections/festa?codigo=F0065")).toBe(
      "https://loja.com/collections/festa?codigo=F0001"
    );
  });

  test("sem código, mantém o link atual", () => {
    expect(buildDressShareUrl(undefined, "https://loja.com/collections/festa?cor=verde")).toBe(
      "https://loja.com/collections/festa?cor=verde"
    );
  });
});
