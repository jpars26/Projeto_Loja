import { render, screen, fireEvent, within, act } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Header from "../components/Header";
import { MoodboardProvider } from "../context/MoodboardContext";
import "@testing-library/jest-dom";

const renderHeader = () =>
  render(
    <BrowserRouter>
      <MoodboardProvider>
        <Header />
      </MoodboardProvider>
    </BrowserRouter>
  );

describe("Cabeçalho", () => {
  test("mostra o nome da loja escrito, com link para a página inicial", () => {
    renderHeader();

    const brand = screen.getByRole("link", { name: /iara noivas, página inicial/i });
    expect(brand).toHaveAttribute("href", "/");
    expect(within(brand).getByText("Iara Noivas")).toBeInTheDocument();
    expect(screen.getByText(/pouso alegre · mg/i)).toBeInTheDocument();
  });

  test("renderiza os links de navegação no menu principal", () => {
    renderHeader();

    const nav = screen.getByRole("navigation", { name: "Menu principal" });
    expect(within(nav).getByRole("link", { name: /início/i })).toHaveAttribute("href", "/");
    expect(within(nav).getByRole("link", { name: /coleções/i })).toHaveAttribute("href", "/collections");
    expect(within(nav).getByRole("link", { name: /sobre/i })).toHaveAttribute("href", "/about");
    expect(within(nav).getByRole("link", { name: /contato/i })).toHaveAttribute("href", "/contact");
  });

  test("tem o botão de agendar prova pelo WhatsApp", () => {
    renderHeader();

    const links = screen.getAllByRole("link", { name: /agendar prova/i });
    expect(links.length).toBeGreaterThan(0);
    links.forEach((link) => expect(link.getAttribute("href")).toContain("wa.me/5535998127656"));
  });

  test("o menu do celular abre e fecha", () => {
    renderHeader();

    const menuButton = screen.getByRole("button", { name: /abrir menu/i });
    const mobileMenu = document.getElementById("menu-celular");
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    expect(mobileMenu).toHaveClass("hidden");

    fireEvent.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");
    expect(mobileMenu).not.toHaveClass("hidden");

    fireEvent.click(screen.getByRole("button", { name: /fechar menu/i }));
    expect(mobileMenu).toHaveClass("hidden");
  });

  test("o círculo IN some quando a página é rolada", () => {
    renderHeader();

    const monogram = screen.getByTestId("header-monogram");
    expect(monogram).not.toHaveClass("md:h-0");

    act(() => {
      window.scrollY = 200;
      window.dispatchEvent(new Event("scroll"));
    });
    expect(monogram).toHaveClass("md:h-0");
  });
});
