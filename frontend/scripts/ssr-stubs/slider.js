import { Children } from "react";

// Mostra o primeiro slide e mantém os demais no HTML, sem as cópias que o
// react-slick cria para o efeito infinito.
const Slider = ({ children }) => (
  <div style={{ display: "flex", overflow: "hidden" }}>
    {Children.map(children, (slide) => (
      <div style={{ flex: "0 0 100%", minWidth: 0 }}>{slide}</div>
    ))}
  </div>
);

export default Slider;
