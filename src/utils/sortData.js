export function sortData(data, type) {
  const sorted = [...data];

  switch (type) {
    case "year-asc":
      return sorted.sort((a, b) => a.Year - b.Year);

    case "year-desc":
      return sorted.sort((a, b) => b.Year - a.Year);

    case "population-asc":
      return sorted.sort((a, b) => a.Population - b.Population);

    case "population-desc":
      return sorted.sort((a, b) => b.Population - a.Population);

    default:
      return sorted;
  }
}