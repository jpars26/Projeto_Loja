import { getFavoritesMessage } from "./whatsapp";

// Os favoritos ficam só no navegador de quem os escolheu, então não existe
// uma página com a lista para mandar. Compartilha o texto com nome e código
// de cada vestido e o link das coleções, onde dá para buscar pelo código.
export const shareFavorites = (moodboardItems) => {
  if (!moodboardItems || moodboardItems.length === 0) {
    alert("Você não tem vestidos favoritados!");
    return;
  }

  const url = `${window.location.origin}/collections`;
  const text = getFavoritesMessage(moodboardItems);

  if (navigator.share) {
    navigator.share({ title: "Meus vestidos favoritos | Iara Noivas", text, url }).catch(() => {});
    return;
  }

  navigator.clipboard
    .writeText(`${text}\n\n${url}`)
    .then(() => alert("Lista copiada para a área de transferência!"))
    .catch(() => alert("Erro ao copiar a lista."));
};
