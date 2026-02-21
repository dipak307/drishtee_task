import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage("favorites", []);

  const toggleFavorite = (year) => {
  setFavorites((prev) =>
    prev.includes(year)
      ? prev.filter((y) => y !== year)
      : [...prev, year]
  );
};

  const isFavorite = (year) => favorites.includes(year);

  return (
    <FavoritesContext.Provider
      value={{ favorites, toggleFavorite, isFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}