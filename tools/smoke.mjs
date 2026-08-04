// Смоук-тест учебного ядра без браузера: node tools/smoke.mjs
globalThis.localStorage = {
  _d: {},
  getItem(k) { return this._d[k] ?? null; },
  setItem(k, v) { this._d[k] = String(v); },
  removeItem(k) { delete this._d[k]; },
};

const { load } = await import('../js/storage.js');
const eng = await import('../js/engine.js');
const { DOGS, THRESHOLDS, unlockedCount, nextDog } = await import('../js/dogs.js');
const { dogSVG } = await import('../js/dogSvg.js');

const assert = (cond, msg) => { if (!cond) { console.error('FAIL:', msg); process.exit(1); } };

load();

assert(eng.ALL.length === 100, '100 фактов');
assert(new Set(eng.INTRO_ORDER).size === 100, 'INTRO_ORDER без дублей');
assert(THRESHOLDS.length === DOGS.length, 'порогов столько же, сколько собак');

for (let r = 0; r < 5; r++) {
  const round = eng.buildRound();
  assert(round.length > 0 && round.length <= 8, `раунд ${r + 1} в пределах 1..8`);
  for (let i = 1; i < round.length; i++) {
    assert(round[i] !== round[i - 1], 'нет соседних дублей в раунде');
  }
  for (const id of round) {
    const [a, b] = eng.parseId(id);
    const opts = eng.options(id);
    assert(opts.length === 4 && new Set(opts).size === 4, `4 уникальных варианта для ${id}`);
    assert(opts.includes(a * b), `правильный ответ среди вариантов для ${id}`);
    eng.answer(id, Math.random() > 0.15);
  }
}

const m = eng.masteredCount();
console.log('после 5 прогулок: выучено', m, '| щенков открыто', unlockedCount(m), '| следующий:', nextDog(m)?.dog.name ?? 'все собраны');
assert(unlockedCount(100) === DOGS.length, 'на 100 фактах открыты все');
assert(unlockedCount(0) === 0, 'на нуле никто не открыт');

assert(dogSVG(DOGS[0]).includes('<svg'), 'SVG щенка рендерится');
assert(dogSVG(DOGS[0], { locked: true }).includes('<svg'), 'силуэт рендерится');
assert(dogSVG({ ...DOGS[0], photo: 'dogs/x.jpg' }).includes('<img'), 'фото-хук работает');

console.log('SMOKE OK');
