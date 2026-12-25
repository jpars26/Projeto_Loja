import { render } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Sections from "../components/Sections";
import Contact from "../pages/Contact";

jest.mock("../context/MoodboardContext", () => ({
  useMoodboard: () => ({ moodboardItems: [] }),
}));

// Leitores de tela e buscadores esperam títulos sem pular nível (h2 → h4).
const headingJumps = (container) => {
  const levels = [...container.querySelectorAll("h1, h2, h3, h4, h5, h6")].map((h) => Number(h.tagName[1]));
  return levels.filter((level, i) => i > 0 && level - levels[i - 1] > 1);
};

const renderWith = (ui) =>
  render(
    <HelmetProvider>
      <BrowserRouter>{ui}</BrowserRouter>
    </HelmetProvider>
  );

describe("Ordem dos títulos", () => {
  test("a página inicial não pula nível de título", () => {
    const { container } = renderWith(
      <>
        <h1>Título</h1>
        <Sections />
      </>
    );
    expect(headingJumps(container)).toEqual([]);
  });

  test("a página de contato não pula nível de título", () => {
    const { container } = renderWith(<Contact />);
    expect(headingJumps(container)).toEqual([]);
  });
});
