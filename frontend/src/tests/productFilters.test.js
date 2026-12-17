import {
  computeAvailableFilterOptions,
  filterProductsByAttributes,
  parseFilterParam,
  normalizeCodeQuery,
  matchesCode,
} from "../utils/productFilters";

const products = [
  { id: "p1", name: "Modernice", color: "verde", model: "sereia" },
  { id: "p2", name: "Ascenção", color: "azul", model: "princesa" },
  { id: "p3", name: "Vênus", color: "verde", model: "princesa" },
  { id: "p4", name: "Sem dados" },
];

describe("computeAvailableFilterOptions", () => {
  test("retorna cores e modelos únicos e ordenados, ignorando produto sem o campo", () => {
    expect(computeAvailableFilterOptions(products)).toEqual({
      colors: ["azul", "verde"],
      models: ["princesa", "sereia"],
    });
  });

  test("retorna listas vazias quando nenhum produto tem os campos", () => {
    expect(computeAvailableFilterOptions([{ id: "p1", name: "Sem dados" }])).toEqual({
      colors: [],
      models: [],
    });
  });
});

describe("filterProductsByAttributes", () => {
  test("sem seleção nenhuma, retorna todos os produtos", () => {
    expect(filterProductsByAttributes(products, {})).toEqual(products);
  });

  test("filtra por cor (OU dentro da dimensão)", () => {
    const result = filterProductsByAttributes(products, { colors: ["azul"] });
    expect(result.map((product) => product.id)).toEqual(["p2"]);
  });

  test("cor e modelo juntos usam E entre dimensões", () => {
    const result = filterProductsByAttributes(products, { colors: ["verde"], models: ["princesa"] });
    expect(result.map((product) => product.id)).toEqual(["p3"]);
  });

  test("produto sem o campo nunca aparece quando aquela dimensão está filtrada", () => {
    const result = filterProductsByAttributes(products, { colors: ["verde", "azul"] });
    expect(result.some((product) => product.id === "p4")).toBe(false);
  });
});

describe("parseFilterParam", () => {
  test("separa por vírgula", () => {
    expect(parseFilterParam("verde,azul")).toEqual(["verde", "azul"]);
  });

  test("valor único vira array de 1", () => {
    expect(parseFilterParam("verde")).toEqual(["verde"]);
  });

  test("null ou string vazia viram array vazio", () => {
    expect(parseFilterParam(null)).toEqual([]);
    expect(parseFilterParam("")).toEqual([]);
  });
});

describe("filtro por código", () => {
  const coded = [
    { id: "a", code: "F0065", color: "verde", model: "princesa" },
    { id: "b", code: "F0143", color: "azul", model: "sereia" },
    { id: "c", code: "N0065", color: "branco", model: "sereia" },
  ];

  test("normalizeCodeQuery limpa acentos, espaços e o prefixo 'Cód.'", () => {
    expect(normalizeCodeQuery("  cód. f0065 ")).toBe("F0065");
    expect(normalizeCodeQuery("")).toBe("");
  });

  test("encontra pelo código completo, sem zeros ou só pelo número", () => {
    expect(filterProductsByAttributes(coded, { code: "F0065" }).map((p) => p.id)).toEqual(["a"]);
    expect(filterProductsByAttributes(coded, { code: "f65" }).map((p) => p.id)).toEqual(["a"]);
    expect(filterProductsByAttributes(coded, { code: "65" }).map((p) => p.id)).toEqual(["a", "c"]);
    expect(filterProductsByAttributes(coded, { code: "N" }).map((p) => p.id)).toEqual(["c"]);
  });

  test("código vazio não filtra e produto sem código não aparece numa busca", () => {
    expect(filterProductsByAttributes(products, { code: "" })).toHaveLength(products.length);
    expect(matchesCode(undefined, "F0001")).toBe(false);
  });

  test("combina código com cor", () => {
    expect(filterProductsByAttributes(coded, { code: "65", colors: ["branco"] }).map((p) => p.id)).toEqual(["c"]);
  });
});
