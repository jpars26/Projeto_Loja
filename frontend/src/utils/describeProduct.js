// Texto alternativo das fotos. Os vestidos de noiva se chamam só "Modelo 01",
// o que não diz nada para leitores de tela nem para a busca de imagens.
const MODEL_LABELS = { evase: "evasê", imperio: "império" };

const describeProduct = ({ id = "", name, model }) =>
  id.startsWith("vestidos-noiva-")
    ? `Vestido de noiva ${model ? `${MODEL_LABELS[model] ?? model} ` : ""}- ${name}`
    : name;

export default describeProduct;
