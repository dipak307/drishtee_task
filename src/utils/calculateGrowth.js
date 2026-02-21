export function calculateGrowth(current, previous) {
  if (!previous) return 0;
  return (((current - previous) / previous) * 100).toFixed(2);
}