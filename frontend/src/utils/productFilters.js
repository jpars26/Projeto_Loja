export const computeAvailableFilterOptions = (products) => {
  const colors = new Set();
  const models = new Set();

  products.forEach((product) => {
    if (product.color) colors.add(product.color);
    if (product.model) models.add(product.model);
  });

  return {
    colors: Array.from(colors).sort(),
    models: Array.from(models).sort(),
  };
};

// Normaliza o que o cliente digitou no campo "Código": aceita "F0065",
// "f65", "cód. F0065" ou só o número "65".
export const normalizeCodeQuery = (value) =>
  (value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .trim()
    .replace(/^COD\.?/, "")
    .replace(/[^A-Z0-9]/g, "");

export const matchesCode = (productCode, query) => {
  const q = normalizeCodeQuery(query);
  if (!q) return true;
  if (!productCode) return false;
  const code = productCode.toUpperCase();
  const [, prefix = "", digits = ""] = code.match(/^([A-Z]*)(\d*)$/) ?? [];
  const [, qPrefix = "", qDigits = ""] = q.match(/^([A-Z]*)(\d*)$/) ?? [];
  // Busca por número (com ou sem letra): compara o valor numérico, então
  // "65", "F65" e "F0065" encontram o mesmo vestido.
  if (qDigits && (!qPrefix || qPrefix === prefix)) {
    return Number(digits) === Number(qDigits);
  }
  return code.includes(q);
};

export const filterProductsByAttributes = (products, { colors = [], models = [], code = "" } = {}) =>
  products.filter((product) => {
    const matchesColor = colors.length === 0 || colors.includes(product.color);
    const matchesModel = models.length === 0 || models.includes(product.model);
    return matchesColor && matchesModel && matchesCode(product.code, code);
  });

export const parseFilterParam = (value) => (value ? value.split(",").filter(Boolean) : []);
