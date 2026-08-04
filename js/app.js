import { load, S, save, fact, resetAll } from './storage.js';
import { buildRound, answer, options, parseId, masteredCount } from './engine.js';
import { DOGS, THRESHOLDS, RARITY, unlockedCount, nextDog } from './dogs.js';
import { dogSVG } from './dogSvg.js';
import { initAudio, sfx, setSoundEnabled } from './audio.js';
import { burst, burstAt, rain } from './confetti.js';

const $ = (sel) => document.querySelector(sel);

const KID_NAME = 'Вера';
const PRAISE = ['Умница!', 'Так держать!', 'Отлично!', 'Супер!', 'Вот это да!', 'Ты молодец!', 'Класс!', 'Гениально!', 'Верно!'];
const ENCOURAGE = ['У тебя всё получится!', 'Почти! Ищем дальше.', 'Смелее! Ошибки — часть квеста.', 'Ничего страшного, попробуем ещё!'];
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function show(id) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
  $(`#screen-${id}`).classList.add('active');
  window.scrollTo(0, 0);
}

function giftBoxSVG() {
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Подарок">
    <rect x="40" y="86" width="120" height="84" rx="14" fill="#f2994a"/>
    <rect x="34" y="70" width="132" height="26" rx="10" fill="#e2574c"/>
    <rect x="92" y="70" width="16" height="100" fill="#ffd28f"/>
    <path d="M 100 70 C 70 40, 60 66, 84 70" fill="none" stroke="#e2574c" stroke-width="10" stroke-linecap="round"/>
    <path d="M 100 70 C 130 40, 140 66, 116 70" fill="none" stroke="#e2574c" stroke-width="10" stroke-linecap="round"/>
    <text x="100" y="142" text-anchor="middle" font-size="34" font-weight="900" fill="#fff">?</text>
  </svg>`;
}

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => t.classList.add('hidden'), 2200);
}

function floatBone(el) {
  const r = el.getBoundingClientRect();
  const span = document.createElement('span');
  span.className = 'float-bone';
  span.textContent = '+1 🦴';
  span.style.left = `${r.left + r.width / 2}px`;
  span.style.top = `${r.top}px`;
  document.body.appendChild(span);
  setTimeout(() => span.remove(), 900);
}

// ---------- ДОМ ----------
function renderHome() {
  const st = S();
  const mastered = masteredCount();
  $('#chip-bones').textContent = `🦴 ${st.bones}`;
  $('#chip-dogs').textContent = `🐶 ${unlockedCount(mastered)}/${DOGS.length}`;
  $('#chip-streak').textContent = `🔥 ${st.streakDays}`;
  const unlocked = DOGS.slice(0, unlockedCount(mastered));
  if (unlocked.length) {
    const last = unlocked[unlocked.length - 1];
    $('#mascot').innerHTML = dogSVG(last);
    $('#home-title').textContent = `${KID_NAME}, ${last.name} ждёт экспедиции!`;
    $('#home-sub').textContent = `Найдено примеров: ${mastered} из 100`;
  } else {
    $('#mascot').innerHTML = giftBoxSVG();
    $('#home-title').textContent = 'Пёсики ×';
    $('#home-sub').textContent = 'Где-то спрятались 20 плюшевых щенков. Решай примеры — найдёшь их всех!';
  }
}

// ---------- РАУНД ----------
let queue = [];
let qIndex = 0;
let currentId = null;
let answered = false;
let pendingUnlocks = [];
let roundStats = { correct: 0, wrong: 0, masteredNow: 0, bonesStart: 0 };

function startRound() {
  queue = buildRound();
  qIndex = 0;
  pendingUnlocks = [];
  roundStats = { correct: 0, wrong: 0, masteredNow: 0, bonesStart: S().bones };
  show('round');
  nextQuestion();
}

function renderDots() {
  $('#round-dots').innerHTML = queue
    .map((_, i) => `<span class="dot${i < qIndex ? ' done' : i === qIndex ? ' now' : ''}"></span>`)
    .join('');
}

function updateHintBtn() {
  $('#btn-hint').disabled = S().bones < 3;
}

function updateRoundBones() {
  $('#chip-bones-round').textContent = `🦴 ${S().bones}`;
}

function nextQuestion() {
  answered = false;
  currentId = queue[qIndex];
  renderDots();
  const [a, b] = parseId(currentId);
  const q = $('#question');
  q.textContent = `${a} × ${b} = ?`;
  q.classList.remove('pop');
  void q.offsetWidth;
  q.classList.add('pop');
  $('#feedback').classList.add('hidden');
  $('#options').innerHTML = options(currentId)
    .map((o) => `<button class="btn option" data-v="${o}">${o}</button>`)
    .join('');
  $('#options').querySelectorAll('.option').forEach((btn) => {
    btn.addEventListener('click', () => onAnswer(btn, Number(btn.dataset.v)));
  });
  updateHintBtn();
  updateRoundBones();
}

function onAnswer(btn, value) {
  if (answered) return;
  answered = true;
  const [a, b] = parseId(currentId);
  const right = a * b;
  const correct = value === right;
  const ev = answer(currentId, correct);

  const fb = $('#feedback');
  if (correct) {
    roundStats.correct += 1;
    btn.classList.add('good');
    sfx.correct();
    burstAt(btn, 18);
    floatBone(btn);
    fb.textContent = pick(PRAISE);
    fb.className = 'feedback praise-good';
  } else {
    roundStats.wrong += 1;
    btn.classList.add('bad');
    for (const x of $('#options').children) {
      if (Number(x.dataset.v) === right) x.classList.add('good');
    }
    sfx.wrong();
    fb.textContent = `${a} × ${b} = ${right}. ${pick(ENCOURAGE)}`;
    fb.className = 'feedback';
    queue.push(currentId); // факт повторится в этой же экспедиции
  }
  fb.classList.remove('hidden');

  if (ev.justMastered) {
    roundStats.masteredNow += 1;
    toast(`${KID_NAME}, ты умница! Пример выучен +2 🦴`);
    const after = unlockedCount(masteredCount());
    const before = unlockedCount(masteredCount() - 1);
    for (let i = before; i < after; i++) pendingUnlocks.push(i);
  }

  updateRoundBones();
  qIndex += 1;
  setTimeout(() => {
    if (pendingUnlocks.length) return showUnlock(pendingUnlocks.shift());
    if (qIndex >= queue.length) endRound();
    else nextQuestion();
  }, correct ? 900 : 1800);
}

// ---------- ПОДСКАЗКА ----------
$('#btn-hint').addEventListener('click', () => {
  if (answered || S().bones < 3) return;
  const st = S();
  st.bones -= 3;
  st.hintsUsed += 1;
  save();
  const right = parseId(currentId).reduce((x, y) => x * y, 1);
  const wrongBtns = [...$('#options').children].filter((x) => Number(x.dataset.v) !== right);
  for (const x of wrongBtns.sort(() => Math.random() - 0.5).slice(0, 2)) {
    x.classList.add('vanished');
  }
  sfx.hint();
  updateHintBtn();
  updateRoundBones();
});

// ---------- ЦЕРЕМОНИЯ ОТКРЫТИЯ ----------
function showUnlock(index) {
  const dog = DOGS[index];
  const rar = RARITY[dog.rarity];
  $('#unlock-rarity').textContent = rar.label;
  $('#unlock-rarity').style.background = rar.color;
  $('#unlock-dog').innerHTML = dogSVG(dog);
  $('#unlock-name').textContent = dog.name;
  $('#unlock-fact').textContent = dog.fact;
  $('#overlay-unlock').classList.remove('hidden');
  sfx.unlock();
  rain(dog.rarity === 'legendary' ? 220 : dog.rarity === 'rare' ? 160 : 110);
  if (!S().celebrated.includes(dog.id)) {
    S().celebrated.push(dog.id);
    save();
  }
}

$('#btn-unlock-ok').addEventListener('click', () => {
  $('#overlay-unlock').classList.add('hidden');
  sfx.tap();
  if (pendingUnlocks.length) return showUnlock(pendingUnlocks.shift());
  if (qIndex >= queue.length) endRound();
  else nextQuestion();
});

// ---------- ИТОГ ПРОГУЛКИ ----------
function pluralExamples(n) {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return 'пример';
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'примера';
  return 'примеров';
}

function endRound() {
  const mastered = masteredCount();
  const nd = nextDog(mastered);
  const last = DOGS.slice(0, unlockedCount(mastered)).pop();
  $('#summary-dog').innerHTML = last ? dogSVG(last) : giftBoxSVG();
  const total = roundStats.correct + roundStats.wrong;
  const share = total ? roundStats.correct / total : 1;
  $('#summary-praise').textContent = share >= 0.8
    ? `${KID_NAME}, ты умница! Отличная экспедиция!`
    : share >= 0.5
      ? `Хороший поиск, ${KID_NAME}! Дальше будет ещё легче.`
      : `${KID_NAME}, не сдавайся! У тебя всё получится!`;
  let text = `${roundStats.correct} из ${total} верно`;
  if (roundStats.masteredNow) text += ` • выучено примеров: ${roundStats.masteredNow}`;
  $('#summary-text').textContent = text;
  $('#summary-bones').textContent = `+${S().bones - roundStats.bonesStart} 🦴`;
  $('#summary-mastered').textContent = nd
    ? `До щенка по имени ${nd.dog.name} осталось найти ${nd.left} ${pluralExamples(nd.left)}`
    : 'Все щенки найдены! Ты невероятный человек. 🏆';
  show('summary');
}

// ---------- КОЛЛЕКЦИЯ ----------
function renderCollection() {
  const mastered = masteredCount();
  $('#chip-dogs-coll').textContent = `🐶 ${unlockedCount(mastered)}/${DOGS.length}`;
  $('#shelf').innerHTML = DOGS
    .map((d, i) => {
      const open = mastered >= THRESHOLDS[i];
      if (open) {
        return `<button class="shelf-cell open" data-i="${i}">${dogSVG(d)}<span class="shelf-name">${d.name}</span></button>`;
      }
      return `<button class="shelf-cell locked" data-i="${i}">${dogSVG(d, { locked: true })}<span class="shelf-name">найди ещё ${THRESHOLDS[i] - mastered}</span></button>`;
    })
    .join('');
  $('#shelf').querySelectorAll('.shelf-cell').forEach((cell) => {
    cell.addEventListener('click', () => {
      const i = Number(cell.dataset.i);
      if (masteredCount() >= THRESHOLDS[i]) openDogCard(i);
      else {
        cell.classList.remove('shake');
        void cell.offsetWidth;
        cell.classList.add('shake');
        sfx.wrong();
      }
    });
  });
}

function openDogCard(i) {
  const dog = DOGS[i];
  const rar = RARITY[dog.rarity];
  $('#card-rarity').textContent = rar.label;
  $('#card-rarity').style.background = rar.color;
  $('#card-dog').innerHTML = dogSVG(dog);
  $('#card-name').textContent = dog.name;
  $('#card-fact').textContent = dog.fact;
  $('#overlay-dogcard').classList.remove('hidden');
  sfx.tap();
}

$('#btn-card-close').addEventListener('click', () => {
  $('#overlay-dogcard').classList.add('hidden');
  sfx.tap();
});

$('#btn-hug').addEventListener('click', (e) => {
  const dogEl = $('#card-dog');
  dogEl.classList.remove('hug');
  void dogEl.offsetWidth;
  dogEl.classList.add('hug');
  sfx.hug();
  burstAt(e.currentTarget, 14);
});

// ---------- РОДИТЕЛЯМ ----------
let pinInput = '';

function buildNumpad() {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0'];
  $('#numpad').innerHTML = keys
    .map((k) => `<button class="numkey" data-k="${k}">${k}</button>`)
    .join('');
  $('#numpad').querySelectorAll('.numkey').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.k;
      sfx.tap();
      if (k === '⌫') pinInput = pinInput.slice(0, -1);
      else if (pinInput.length < 4) pinInput += k;
      renderPinDots();
      if (pinInput.length === 4) {
        if (pinInput === S().pin) {
          pinInput = '';
          $('#pin-gate').classList.add('hidden');
          $('#parents-content').classList.remove('hidden');
          renderParents();
        } else {
          $('#pin-dots').classList.add('error');
          sfx.wrong();
          setTimeout(() => {
            pinInput = '';
            renderPinDots();
            $('#pin-dots').classList.remove('error');
          }, 450);
        }
      }
    });
  });
}

function renderPinDots() {
  [...$('#pin-dots').children].forEach((d, i) => {
    d.classList.toggle('filled', i < pinInput.length);
  });
}

function lockParents() {
  pinInput = '';
  renderPinDots();
  $('#parents-content').classList.add('hidden');
  $('#pin-gate').classList.remove('hidden');
}

function factClass(id) {
  const f = fact(id);
  if (f.seen === 0) return 'c-new';
  if (f.mastered) return 'c-master';
  return f.wrong > f.correct ? 'c-learn rough' : 'c-learn';
}

function renderParents() {
  const st = S();
  const mastered = masteredCount();
  const totalAnswers = st.totalCorrect + st.totalWrong;
  $('#stats-grid').innerHTML = [
    ['Выучено', `${mastered}/100`],
    ['Ответов', totalAnswers],
    ['Точность', totalAnswers ? `${Math.round((st.totalCorrect / totalAnswers) * 100)}%` : '—'],
    ['Щенков', `${unlockedCount(mastered)}/${DOGS.length}`],
    ['Дней подряд', st.streakDays],
    ['Косточек', st.bones],
  ].map(([k, v]) => `<div class="stat"><b>${v}</b><span>${k}</span></div>`).join('');

  let html = '<tr><th class="corner">×</th>';
  for (let b = 1; b <= 10; b++) html += `<th>${b}</th>`;
  html += '</tr>';
  for (let a = 1; a <= 10; a++) {
    html += `<tr><th>${a}</th>`;
    for (let b = 1; b <= 10; b++) {
      const id = `${a}x${b}`;
      html += `<td class="hc ${factClass(id)}" data-id="${id}"></td>`;
    }
    html += '</tr>';
  }
  const hm = $('#heatmap');
  hm.innerHTML = html;
  hm.querySelectorAll('.hc').forEach((td) => {
    td.addEventListener('click', () => {
      hm.querySelectorAll('.sel').forEach((x) => x.classList.remove('sel'));
      td.classList.add('sel');
      const [a, b] = parseId(td.dataset.id);
      const f = fact(td.dataset.id);
      $('#fact-detail').textContent = f.seen === 0
        ? `${a} × ${b} — ещё не встречался.`
        : `${a} × ${b} — раз ${f.seen}: верно ${f.correct}, ошибок ${f.wrong}. Серия: ${f.streak} из 3${f.mastered ? ' • выучен ✓' : ''}`;
    });
  });
  $('#toggle-sound').checked = st.settings.sound;
}

$('#toggle-sound').addEventListener('change', (e) => {
  S().settings.sound = e.target.checked;
  setSoundEnabled(e.target.checked);
  save();
});

$('#btn-reset').addEventListener('click', () => {
  if (!confirm('Сбросить ВСЁ: выученные факты, косточки и коллекцию щенков?')) return;
  resetAll();
  lockParents();
  renderHome();
  toast('Начали с чистого листа 🐾');
});

// ---------- НАВИГАЦИЯ ----------
$('#btn-walk').addEventListener('click', () => { sfx.tap(); startRound(); });
$('#btn-again').addEventListener('click', () => { sfx.tap(); startRound(); });
$('#btn-home-from-summary').addEventListener('click', () => { sfx.tap(); renderHome(); show('home'); });
$('#btn-leave').addEventListener('click', () => { sfx.tap(); renderHome(); show('home'); });
$('#btn-collection').addEventListener('click', () => { sfx.tap(); renderCollection(); show('collection'); });
$('#btn-coll-back').addEventListener('click', () => { sfx.tap(); renderHome(); show('home'); });
$('#btn-parents').addEventListener('click', () => { sfx.tap(); lockParents(); show('parents'); });
$('#btn-par-back').addEventListener('click', () => { sfx.tap(); renderHome(); show('home'); });

// ---------- СТАРТ ----------
load();
initAudio();
setSoundEnabled(S().settings.sound);
buildNumpad();
renderHome();

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
