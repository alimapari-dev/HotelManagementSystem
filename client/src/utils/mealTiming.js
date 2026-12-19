// Quoted interval at confirmation, not a countdown. A revision replaces the old finish time.
export function mealTiming(order) {
  const start = Date.parse(order?.estimatedStartAt);
  const ready = Date.parse(order?.estimatedReadyAt);
  const confirmed = Date.parse(order?.confirmedAt);
  if (![start, ready, confirmed].every(Number.isFinite) || start > ready) return null;
  const wait = Math.max(0, Math.round((start - confirmed) / 60000));
  const cook = Math.round((ready - start) / 60000);
  return { wait, cook, total: wait + cook };
}
export function mealQuote(order) {
  const value = mealTiming(order);
  return (
    value && value.wait + " min wait + " + value.cook + " min prep = " + value.total + " min from confirmation"
  );
}
