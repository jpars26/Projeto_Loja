// No HTML gerado no build, a imagem precisa existir de verdade (a biblioteca
// só renderiza um espaço vazio no servidor).
export const LazyLoadImage = ({ effect, wrapperClassName, ...props }) => {
  const image = <img loading="lazy" decoding="async" {...props} />;
  return wrapperClassName ? <span className={wrapperClassName}>{image}</span> : image;
};
