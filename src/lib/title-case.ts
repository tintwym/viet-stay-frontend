const SMALL_WORDS = new Set([
  "a",
  "an",
  "the",
  "and",
  "or",
  "nor",
  "but",
  "as",
  "of",
  "to",
  "in",
  "on",
  "for",
  "with",
  "from",
  "at",
  "by",
  "via",
  "into",
  "onto",
  "toward",
  "towards",
  "per",
]);

/** Vietnamese place-name syllables that look like English small words (Hoi An, My An). */
const PLACE_PREFIXES = new Set([
  "hoi",
  "hội",
  "my",
  "mỹ",
  "long",
  "nghe",
  "nghệ",
  "binh",
  "bình",
  "phu",
  "phú",
  "tan",
  "tân",
  "thuan",
  "thuận",
  "vinh",
  "vĩnh",
  "hoa",
  "hòa",
  "hoà",
  "dien",
  "điện",
  "di",
  "dĩ",
  "xuan",
  "xuân",
]);

const SEPARATOR = /^(\s+|[&/·–—→+|:]+)$/;
const BREAK = /[–—→:|]/;

function capWord(word: string, force: boolean): string {
  if (!word) return word;
  // Keep acronyms and tokens with digits (2nd, 7am).
  if (/^[A-Z0-9]{2,}$/.test(word) || /\d/.test(word)) return word;
  const lower = word.toLowerCase();
  if (!force && SMALL_WORDS.has(lower)) return lower;
  return lower.replace(/\p{L}/u, (letter) => letter.toUpperCase());
}

function capToken(token: string, force: boolean): string {
  const match = /^([^\p{L}\p{N}]*)(.*?)([^\p{L}\p{N}]*)$/u.exec(token);
  if (!match || !match[2]) return token;
  const [, lead, core, trail] = match;
  const body = core
    .split(/([-‑])/)
    .map((part) => (part === "-" || part === "‑" ? part : capWord(part, force || part !== core)))
    .join("");
  return `${lead}${body}${trail}`;
}

function bare(token: string): string {
  return token.replace(/[^\p{L}\p{N}]/gu, "").toLowerCase();
}

/** Title-case English headings such as “Hoi An & Hue heritage”. */
export function titleCaseEn(value: string): string {
  const parts = value.split(/(\s+|[&/·–—→+|:]+)/);
  const wordIndexes = parts
    .map((part, index) => (part && !SEPARATOR.test(part) && bare(part) ? index : -1))
    .filter((index) => index >= 0);

  const out = [...parts];
  wordIndexes.forEach((index, position) => {
    const token = parts[index];
    const previous = position > 0 ? wordIndexes[position - 1] : -1;
    const next = position < wordIndexes.length - 1 ? wordIndexes[position + 1] : -1;
    const between = (from: number, to: number) => parts.slice(from + 1, to).join("");
    const startsClause =
      previous < 0 || BREAK.test(between(previous, index)) || /[.?!]$/.test(parts[previous]);
    const endsClause =
      next < 0 || BREAK.test(between(index, next)) || /[,.;?!]$/.test(token);
    const placeName =
      previous >= 0 &&
      bare(token) === "an" &&
      (PLACE_PREFIXES.has(bare(parts[previous])) ||
        (token.includes("An") && /^\p{Lu}/u.test(parts[previous])));
    out[index] = capToken(token, startsClause || endsClause || placeName);
  });
  return out.join("");
}
