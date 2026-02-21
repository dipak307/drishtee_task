import { useFavorites } from "../../context/FavoritesContext";

export default function FavoriteButton({ year }) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const favorite = isFavorite(year);

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        toggleFavorite(year);
      }}
      aria-label="Toggle Favorite"
      style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        fontSize: "18px",
      }}
    >
      {favorite ? "⭐" : "☆"}
    </button>
  );
}