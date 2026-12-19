import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Contact from "../pages/Contact";

jest.mock("../context/MoodboardContext", () => ({
  useMoodboard: () => ({ moodboardItems: [] }),
}));

const renderPage = () =>
  render(
    <HelmetProvider>
      <BrowserRouter>
        <Contact />
      </BrowserRouter>
    </HelmetProvider>
  );

describe("Contact Page", () => {
  test("Renderiza as seções principais", () => {
    renderPage();

    expect(screen.getByRole("heading", { name: /vamos conversar/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /dúvidas frequentes/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /nossa localização/i })).toBeInTheDocument();
  });

  test("Não tem formulário, só o contato pelo WhatsApp", () => {
    const { container } = renderPage();

    expect(container.querySelector("form, input, textarea")).toBeNull();
    expect(screen.getByRole("link", { name: "Conversar pelo WhatsApp" })).toHaveAttribute(
      "href",
      "https://wa.me/5535998127656"
    );
  });

  test("SEO está configurado corretamente", async () => {
    renderPage();
    expect(document.title).toBe("Contato e Endereço | Iara Noivas em Pouso Alegre, MG");
  });
});
