import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Hero from "../components/Hero";

const renderHero = () =>
  render(
    <BrowserRouter>
      <Hero />
    </BrowserRouter>
  );

describe("Hero Component", () => {
  test("o vídeo fica num quadro próprio, sem nenhum texto por cima", () => {
    renderHero();

    const video = screen.getByTestId("hero-section").querySelector("video");
    const frame = screen.getByTestId("hero-video-frame");
    expect(frame).toContainElement(video);
    // As frases do próprio vídeo não podem ser cobertas pelo texto do site.
    expect(frame.textContent.replace("Seu navegador não suporta vídeos.", "").trim()).toBe("");
    expect(frame).not.toContainElement(screen.getByRole("heading", { level: 1 }));
  });

  test("exibe o título com as palavras-chave, incluindo o aluguel", () => {
    renderHero();

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Vestidos de noiva, aluguel de vestidos de festa e ternos em Pouso Alegre",
      })
    ).toBeInTheDocument();
  });

  test("tem os botões de ver a coleção e de agendar a prova pelo WhatsApp", () => {
    renderHero();

    expect(screen.getByRole("link", { name: /ver coleção/i })).toHaveAttribute("href", "/collections");
    expect(screen.getByRole("link", { name: /agendar prova/i }).getAttribute("href")).toContain(
      "wa.me/5535998127656"
    );
  });
});
