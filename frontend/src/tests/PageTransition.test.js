import { render, screen } from "@testing-library/react";
import gsap from "gsap";
import PageTransition from "../components/PageTransition";

let mockPathname = "/";
jest.mock("react-router-dom", () => ({
  useLocation: () => ({ pathname: mockPathname }),
}));

describe("PageTransition", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockPathname = "/";
  });

  test("renderiza os filhos, sem animar na primeira carga", () => {
    render(
      <PageTransition>
        <div>Conteúdo da página</div>
      </PageTransition>
    );

    expect(screen.getByText("Conteúdo da página")).toBeInTheDocument();
    expect(gsap.fromTo).not.toHaveBeenCalled();
  });

  test("dispara o fade de entrada via gsap ao trocar de página", () => {
    const page = () => (
      <PageTransition>
        <div>Conteúdo</div>
      </PageTransition>
    );
    const { rerender } = render(page());
    mockPathname = "/about";
    rerender(page());

    expect(gsap.fromTo).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ opacity: 0 }),
      expect.objectContaining({ opacity: 1 })
    );
  });
});
