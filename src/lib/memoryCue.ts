const CUES = [
  "As you mentioned earlier,",
  "Building upon our previous exchange,",
  "Continuing from before,",
  "You previously asked about this —",
  "Returning to your earlier question,"
];

export function maybeAddMemoryCue(
  answer: string,
  recentUserMessages: string[]
) {
  if (recentUserMessages.length < 2) return answer;

  const last = recentUserMessages[recentUserMessages.length - 1];
  const prev = recentUserMessages[recentUserMessages.length - 2];

  // Simple overlap detection
  const overlap = last
    .toLowerCase()
    .split(" ")
    .filter(w => w.length > 4 && prev.toLowerCase().includes(w));

  // Only trigger sometimes
  if (overlap.length >= 2 && Math.random() < 0.35) {
    const cue = CUES[Math.floor(Math.random() * CUES.length)];
    return `${cue} ${answer}`;
  }

  return answer;
}
