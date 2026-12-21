const SMALL_WORDS = new Set([
  "the",
  "and",
  "or",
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
]);

function capToken(token: string, force: boolean): string {
  if (!token) return token;
  if (/^[A-Z0-9]{2,}$/.test(token)) return token;
  if (token.includes("‑") || token.includes("-")) {
    return token
      .split(/([-‑])/)
      .map((part) => (part === "-" || part === "‑" ? part : capToken(part, true)))
      .join("");
  }
  const lower = token.toLowerCase();
  if (!force && SMALL_WORDS.has(lower)) return lower;
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

/** Title-case English listing names such as “Hoi An & Hue heritage”. */
export function titleCaseEn(value: string): string {
  const parts = value.split(/(\s+|[&/·])/);
  const words = parts.filter((part) => part && !/^\s+$/.test(part) && !/^[&/·]$/.test(part));
  let wordIndex = 0;
  return parts
    .map((part) => {
      if (!part || /^\s+$/.test(part) || /^[&/·]$/.test(part)) return part;
      const force = wordIndex === 0 || wordIndex === words.length - 1;
      wordIndex += 1;
      return capToken(part, force);
    })
    .join("");
}
