import { formatNumber } from "../../utils/formatNumber";

export default function ComparePanel({
  year1,
  year2,
  data,
  clearSelection,
}) {
  if (!year1 || !year2 || year1 === year2) {
    return null;
  }

  const first = data.find((item) => item.Year === year1);
  const second = data.find((item) => item.Year === year2);

  if (!first || !second) {
    return null;
  }

  const difference =
    second.Population - first.Population;

  const growth = (
    (difference / first.Population) *
    100
  ).toFixed(2);

  const isPositive = difference >= 0;

  return (
    <section className="compare-card">
      <div className="compare-header">
        <h3>
          {year1} → {year2}
        </h3>

        <button
          className="compare-clear"
          onClick={clearSelection}
        >
          ✕
        </button>
      </div>

      <div className="compare-stats">
        <div className="compare-box">
          <span className="label">Difference</span>
          <span className="value">
            {formatNumber(Math.abs(difference))}
          </span>
        </div>

        <div className="compare-box">
          <span className="label">Growth</span>
          <span
            className={`value ${
              isPositive ? "positive" : "negative"
            }`}
          >
            {growth}% {isPositive ? "↑" : "↓"}
          </span>
        </div>
      </div>
    </section>
  );
}