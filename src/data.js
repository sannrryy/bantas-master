import raw from "./content.json";

export const lessons = raw.L.map(([name, code, intro, usage, good, bad]) => ({
  name,
  code,
  intro,
  usage,
  good,
  bad,
}));

export const symbols = raw.S;

export const questions = raw.Q.map(([text, codes, explain, answer]) => ({
  text,
  codes,
  explain,
  answer,
}));

export const nameByCode = Object.fromEntries(
  lessons.map((lesson) => [lesson.code, lesson.name]),
);

export function displaySymbol(code) {
  const symbol = symbols[code];
  return Array.isArray(symbol) ? symbol.join(" ") : symbol;
}

export function glyph(codes, index) {
  const code = codes[index];
  let seen = 0;
  for (let i = 0; i < index; i++) {
    if (codes[i] === code) seen += 1;
  }
  const symbol = symbols[code];
  return Array.isArray(symbol) ? symbol[seen % 2] : symbol;
}

export function lessonIndexByCode(code) {
  return lessons.findIndex((lesson) => lesson.code === code);
}