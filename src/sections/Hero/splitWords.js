/**
 * Splits a line of text into `.word-mask > span` pairs so GSAP can animate
 * each inner span up out of an overflow-hidden wrapper (the classic
 * Apple/Awwwards line-reveal). Returns React-ready data, not JSX, so it
 * can be reused for any headline without pulling in GSAP's paid SplitText
 * plugin — this does the same job for whole-word reveals at zero cost.
 */
export function splitWords(line) {
  return line.split(" ").map((word, i) => ({
    key: `${word}-${i}`,
    word,
  }));
}
