const KEY = 'multiplydogs.v1';

const defaults = () => ({
  facts: {},
  bones: 0,
  totalCorrect: 0,
  totalWrong: 0,
  hintsUsed: 0,
  streakDays: 0,
  totalDays: 0,
  lastActiveDate: null,
  celebrated: [],
  settings: { sound: true },
  pin: '3010',
  startedAt: Date.now(),
});

let state = null;

export function load() {
  try {
    state = { ...defaults(), ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  } catch {
    state = defaults();
  }
  touchDay();
  return state;
}

export const S = () => state;

export function save() {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function fact(id) {
  if (!state.facts[id]) {
    state.facts[id] = { seen: 0, correct: 0, wrong: 0, streak: 0, mastered: false, last: 0 };
  }
  return state.facts[id];
}

function dateStr(ts) {
  return new Date(ts).toISOString().slice(0, 10);
}

export function touchDay() {
  const t = dateStr(Date.now());
  if (state.lastActiveDate === t) return;
  const yesterday = dateStr(Date.now() - 864e5);
  state.streakDays = state.lastActiveDate === yesterday ? state.streakDays + 1 : 1;
  state.totalDays += 1;
  state.lastActiveDate = t;
  save();
}

export function resetAll() {
  state = defaults();
  save();
}
