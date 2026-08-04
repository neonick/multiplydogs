import { S, fact, save } from './storage.js';

export const ROUND_SIZE = 8;
export const MASTERY = 3;

export const ALL = [];
for (let a = 1; a <= 10; a++) {
  for (let b = 1; b <= 10; b++) ALL.push(`${a}x${b}`);
}

// Порядок ввода новых фактов: сначала таблицы с заметными паттернами
export const INTRO_ORDER = [];
for (const t of [2, 5, 10, 3, 4, 6, 7, 8, 9, 1]) {
  for (let m = 1; m <= 10; m++) INTRO_ORDER.push(`${t}x${m}`);
}

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function masteredCount() {
  return ALL.reduce((n, id) => n + (fact(id).mastered ? 1 : 0), 0);
}

// Раскладка «чётные индексы, потом нечётные» — без соседних дублей,
// если самый частый факт встречается не больше ceil(n/2) раз.
function noAdjacents(q) {
  const counts = new Map();
  for (const x of q) counts.set(x, (counts.get(x) || 0) + 1);
  const items = shuffle([...counts.entries()]).sort((a, b) => b[1] - a[1]);
  const res = new Array(q.length);
  let i = 0;
  for (const [val, c] of items) {
    for (let k = 0; k < c; k++) {
      if (i >= q.length) i = 1;
      res[i] = val;
      i += 2;
    }
  }
  return res;
}

export function buildRound(size = ROUND_SIZE) {
  const learn = shuffle(ALL.filter((id) => {
    const f = fact(id);
    return f.seen > 0 && !f.mastered;
  }));
  const unseen = INTRO_ORDER.filter((id) => fact(id).seen === 0);
  const mastered = shuffle(ALL.filter((id) => fact(id).mastered));

  if (!learn.length && !mastered.length) {
    // Самая первая прогулка: 3 новых факта по 3 раза — первый щенок достижим сразу
    const q = [];
    for (const id of unseen.slice(0, 3)) q.push(id, id, id);
    return noAdjacents(q).slice(0, size);
  }

  const fresh = unseen.slice(0, learn.length ? 2 : 4);
  const q = [...learn, ...fresh];
  // дозаполнение: сначала выученные, потом по одному повтору изучаемых
  // (прогулка может выйти короче 8 — лучше короче, чем долбить одно и то же)
  const pool = [...mastered, ...shuffle(learn)];
  let pi = 0;
  while (q.length < size && pi < pool.length) q.push(pool[pi++]);
  return noAdjacents(q).slice(0, size);
}

export function answer(id, correct) {
  const f = fact(id);
  const st = S();
  f.seen += 1;
  f.last = Date.now();
  if (correct) {
    f.correct += 1;
    f.streak += 1;
    st.totalCorrect += 1;
    st.bones += 1;
    let justMastered = false;
    if (!f.mastered && f.streak >= MASTERY) {
      f.mastered = true;
      justMastered = true;
      st.bones += 2;
    }
    save();
    return { justMastered };
  }
  f.wrong += 1;
  f.streak = 0;
  st.totalWrong += 1;
  save();
  return { justMastered: false };
}

export function options(id) {
  const [a, b] = id.split('x').map(Number);
  const right = a * b;
  const set = new Set([right]);
  const near = shuffle([
    a * (b + 1), a * (b - 1), (a + 1) * b, (a - 1) * b,
    right + a, right - a, right + b, right - b,
    right + 1, right - 1, right + 10, right - 10,
  ]);
  for (const c of near) {
    if (set.size >= 4) break;
    if (c > 0 && c !== right) set.add(c);
  }
  let guard = 0;
  while (set.size < 4 && guard++ < 100) {
    const c = right + Math.floor(Math.random() * 17) - 8;
    if (c > 0 && c !== right) set.add(c);
  }
  return shuffle([...set]);
}

export function parseId(id) {
  return id.split('x').map(Number);
}
