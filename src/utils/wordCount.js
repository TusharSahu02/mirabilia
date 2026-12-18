const STOP_WORDS = new Set(
  "a about an and are as at be but by can for from had has have he her his i if in into is it its just me my no not of on one only or our so some than that the their them then there they this to too up us very was we were what when where which who will with you your".split(
    " ",
  ),
);

function splitWords(value) {
  if (typeof Intl !== "undefined" && Intl.Segmenter) {
    return [
      ...new Intl.Segmenter(undefined, { granularity: "word" }).segment(value),
    ]
      .filter((part) => part.isWordLike)
      .map((part) => part.segment);
  }
  return value.trim() ? value.trim().split(/\s+/) : [];
}

function normalizeWord(word) {
  return word.toLowerCase().replace(/[^\p{L}\p{N}']/gu, "");
}

export function countText(
  text,
  { readingSpeed = 238, speakingSpeed = 150 } = {},
) {
  const value = String(text);
  const words = splitWords(value);
  const normalized = words.map(normalizeWord).filter(Boolean);
  const sentences = value.trim()
    ? (value.match(/[^.!?]+[.!?]*/g) || []).filter((part) => part.trim()).length
    : 0;
  const paragraphs = value.trim()
    ? value.split(/\n\s*\n/).filter((part) => part.trim()).length
    : 0;

  let longestWord = "";
  for (const word of normalized) {
    if (word.length > longestWord.length) longestWord = word;
  }

  const counts = new Map();
  for (const word of normalized) {
    if (STOP_WORDS.has(word)) continue;
    counts.set(word, (counts.get(word) || 0) + 1);
  }
  const frequentWords = [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 12)
    .map(([word, count]) => ({ word, count }));
  const safeReading = Math.min(1000, Math.max(50, Number(readingSpeed) || 238));
  const safeSpeaking = Math.min(
    1000,
    Math.max(50, Number(speakingSpeed) || 150),
  );

  return {
    words: words.length,
    chars: value.length,
    charsNoSpaces: value.replace(/\s/g, "").length,
    bytes: new TextEncoder().encode(value).length,
    sentences,
    paragraphs,
    lines: value ? value.split("\n").length : 0,
    uniqueWords: new Set(normalized).size,
    avgSentenceLength: sentences ? words.length / sentences : 0,
    avgWordLength: normalized.length
      ? normalized.reduce((sum, word) => sum + word.length, 0) /
        normalized.length
      : 0,
    longestWord,
    frequentWords,
    readingMinutes: words.length / safeReading,
    speakingMinutes: words.length / safeSpeaking,
  };
}

export function formatDuration(minutes) {
  const totalSeconds = Math.round(minutes * 60);
  if (totalSeconds < 60) return `${totalSeconds}s`;
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return secs ? `${mins}m ${secs}s` : `${mins}m`;
}
