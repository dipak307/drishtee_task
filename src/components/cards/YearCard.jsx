import { calculateGrowth } from "../../utils/calculateGrowth";
import { formatNumber } from "../../utils/formatNumber";
import FavoriteButton from "./FavoriteButton";

export default function YearCard({
  item,
  previous,
  selected,
  onClick,
}) {
  const growth = calculateGrowth(item.Population, previous?.Population);

  return (
    <article
  className={`card ${selected ? "active" : ""}`}
  onClick={onClick}
  tabIndex={0}
  role="button"
  aria-pressed={selected}
  aria-label={`Year ${item.Year} population data`}
  onKeyDown={(e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick();
    }
  }}
>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h3>{item.Year}</h3>
        <FavoriteButton year={item.Year} />
      </div>

      <p>Population: {formatNumber(item.Population)}</p>
      <p>Growth: {growth}%</p>
    </article>
  );
}