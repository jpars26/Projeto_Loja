import { act, renderHook } from "@testing-library/react";
import { MoodboardProvider, useMoodboard } from "../context/MoodboardContext";
import catalog from "../data/catalog";

const wrapper = ({ children }) => <MoodboardProvider>{children}</MoodboardProvider>;
const dress = catalog.find((collection) => collection.category === "festa").products[0];

describe("MoodboardContext", () => {
  beforeEach(() => localStorage.clear());

  it("restaura os favoritos salvos ao recarregar a página, com a foto atual", () => {
    localStorage.setItem("moodboard", JSON.stringify([{ ...dress, image: "/assets/hash-antigo.webp" }]));
    const { result } = renderHook(() => useMoodboard(), { wrapper });
    expect(result.current.moodboardItems).toEqual([dress]);
  });

  it("descarta favoritos de vestidos que saíram do catálogo", () => {
    localStorage.setItem("moodboard", JSON.stringify([{ id: "nao-existe" }, dress]));
    const { result } = renderHook(() => useMoodboard(), { wrapper });
    expect(result.current.moodboardItems).toEqual([dress]);
  });

  it("não duplica um vestido já favoritado", () => {
    const { result } = renderHook(() => useMoodboard(), { wrapper });
    act(() => result.current.addToMoodboard(dress));
    act(() => result.current.addToMoodboard(dress));
    expect(result.current.moodboardItems).toHaveLength(1);
    expect(JSON.parse(localStorage.getItem("moodboard"))).toHaveLength(1);
  });

  it("ignora um valor corrompido no localStorage", () => {
    localStorage.setItem("moodboard", "{quebrado");
    const { result } = renderHook(() => useMoodboard(), { wrapper });
    expect(result.current.moodboardItems).toEqual([]);
  });
});
