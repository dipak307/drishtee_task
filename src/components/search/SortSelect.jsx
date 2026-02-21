export default function SortSelect({ value, onChange }) {
  return (
    <select
  className="input"
  value={value}
  onChange={(e) => onChange(e.target.value)}
>
  <option value="year-asc">Year ↑</option>
  <option value="year-desc">Year ↓</option>
  <option value="population-asc">Population ↑</option>
  <option value="population-desc">Population ↓</option>
</select>
  );
}