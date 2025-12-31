export function isMemoryRecall(query: string) {
  const q = query.toLowerCase();

  return (
    q.includes("remember") ||
    q.includes("earlier") ||
    q.includes("from before") ||
    q.includes("you said") ||
    q.includes("previous") ||
    q.includes("last time")
  );
}
