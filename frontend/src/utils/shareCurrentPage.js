export const shareCurrentPage = (url = window.location.href) => {
  const shareData = {
    title: document.title,
    text: "Confira essa página!",
    url,
  };

  if (navigator.share) {
    navigator.share(shareData).catch((err) => console.log("Erro ao compartilhar:", err));
  } else {
    navigator.clipboard
      .writeText(url)
      .then(() => alert("Link copiado!"))
      .catch(() => alert("Erro ao copiar o link."));
  }
};
