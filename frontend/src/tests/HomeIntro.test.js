import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import HomeIntro from "../components/HomeIntro";
import Footer from "../components/Footer";

describe("Conteúdo de SEO local", () => {
  test("A página inicial fala da loja em Pouso Alegre e liga cada coleção", () => {
    render(<BrowserRouter><HomeIntro /></BrowserRouter>);
    expect(screen.getByRole("heading", { name: /loja de noivas em pouso alegre/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "vestidos de noiva" })).toHaveAttribute("href", "/collections/noivas");
    expect(screen.getByRole("link", { name: /madrinha e formatura/i })).toHaveAttribute("href", "/collections/festa");
    expect(screen.getByRole("link", { name: /ternos para noivos/i })).toHaveAttribute("href", "/collections/ternos");
  });

  test("O rodapé traz endereço, telefone e o ano atual", () => {
    render(<BrowserRouter><Footer /></BrowserRouter>);
    expect(screen.getByText(/Av\. Doutor Lisboa, 231/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "(35) 99812-7656" })).toHaveAttribute("href", "tel:+5535998127656");
    expect(screen.getByText(new RegExp(`© ${new Date().getFullYear()} Iara Noivas`))).toBeInTheDocument();
  });
});
