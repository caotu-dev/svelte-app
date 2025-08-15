export function getRandomItems<T>(arr: T[], limit: number): T[] {
  if (limit >= arr.length) {
    return [...arr]; // all items, no duplicates
  }

  return shuffleArray(arr).slice(0, limit);
}

export function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
