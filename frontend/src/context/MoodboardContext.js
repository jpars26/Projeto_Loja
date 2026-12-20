import React, { createContext, useState, useContext } from "react";
import catalog from "../data/catalog";

const STORAGE_KEY = "moodboard";

const MoodboardContext = createContext();

const productsById = new Map(
  catalog.flatMap((collection) => collection.products).map((product) => [product.id, product])
);

// Lê os favoritos salvos. Cada um é trocado pela versão atual do catálogo: o
// endereço das fotos muda a cada deploy, e vestidos que saíram do site somem.
// No HTML gerado no build não há localStorage, e um valor corrompido não pode
// derrubar o site.
const loadSavedItems = () => {
  if (typeof window === "undefined") return [];
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(saved)) return [];
    return saved.map((item) => productsById.get(item?.id)).filter(Boolean);
  } catch {
    return [];
  }
};

const saveItems = (items) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Navegação privada ou armazenamento cheio: os favoritos ficam só na sessão.
  }
};

export const MoodboardProvider = ({ children }) => {
  const [moodboardItems, setMoodboardItems] = useState(loadSavedItems);

  const addToMoodboard = (item) => {
    setMoodboardItems((prevItems) => {
      if (prevItems.some((saved) => saved.id === item.id)) return prevItems;
      const updatedItems = [...prevItems, item];
      saveItems(updatedItems);
      return updatedItems;
    });
  };

  const removeFromMoodboard = (id) => {
    setMoodboardItems((prevItems) => {
      const updatedItems = prevItems.filter((item) => item.id !== id);
      saveItems(updatedItems);
      return updatedItems;
    });
  };

  return (
    <MoodboardContext.Provider value={{ moodboardItems, addToMoodboard, removeFromMoodboard }}>
      {children}
    </MoodboardContext.Provider>
  );
};

export const useMoodboard = () => useContext(MoodboardContext);
