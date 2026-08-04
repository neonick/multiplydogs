// 20 плюшевых щенков Douglas. Щенок открывается, когда выучено THRESHOLDS[i] фактов.
// Чтобы заменить SVG на фото реальной игрушки: положите файл в dogs/ и укажите photo.

export const THRESHOLDS = [1, 2, 4, 6, 9, 12, 16, 20, 25, 30, 36, 42, 48, 54, 60, 66, 72, 78, 86, 100];

export const RARITY = {
  common: { label: 'Обычный', color: '#7cb56b' },
  rare: { label: 'Редкий', color: '#5a9bd8' },
  legendary: { label: 'Легендарный', color: '#e0a52e' },
};

export const DOGS = [
  { id: 'bulka', name: 'Булка', body: '#f2dcc0', ear: '#d9b183', muzzle: '#fff7ec', ears: 'floppy', acc: 'bandana', accColor: '#e2574c', fact: 'Спит калачиком и видит сны про косточки.', photo: null },
  { id: 'knopka', name: 'Кнопка', body: '#f6c6cf', ear: '#e58ea1', muzzle: '#fdeef2', ears: 'floppy', acc: 'bow', accColor: '#7fd1c1', fact: 'Самая маленькая, но гавкает громче всех.', photo: null },
  { id: 'ponchik', name: 'Пончик', body: '#e0a869', ear: '#b97f43', muzzle: '#fff1dd', ears: 'floppy', acc: 'bandana', accColor: '#f2994a', fact: 'Круглый, тёплый и всегда рад тебя видеть.', photo: null },
  { id: 'sonya', name: 'Соня', body: '#d5c6e8', ear: '#b39dd6', muzzle: '#f0e9f8', ears: 'floppy', acc: 'hat', accColor: '#9b72cf', fact: 'После каждой прогулки — пять минуточек сна.', photo: null },
  { id: 'tyubik', name: 'Тюбик', body: '#bfe3d0', ear: '#8fc7ab', muzzle: '#eaf7f0', ears: 'floppy', acc: null, accColor: null, fact: 'Любит, когда ему читают вслух.', photo: null },
  { id: 'mila', name: 'Мила', body: '#fdf6ec', ear: '#e8c39e', muzzle: '#ffffff', ears: 'floppy', acc: 'bow', accColor: '#e2574c', fact: 'Собирает камушки и дарит их друзьям.', photo: null },
  { id: 'bublik', name: 'Бублик', body: '#b98a5e', ear: '#96683f', muzzle: '#fff1dd', ears: 'floppy', acc: null, accColor: null, fact: 'Умеет вертеться волчком.', photo: null },
  { id: 'kroshka', name: 'Крошка', body: '#ffd9b8', ear: '#f0b280', muzzle: '#fff3e6', ears: 'floppy', acc: 'bow', accColor: '#7fd1c1', fact: 'Боится пылесоса, но по вторникам они дружат.', photo: null },
  { id: 'pufik', name: 'Пуфик', body: '#d8cfc7', ear: '#b3a79d', muzzle: '#f2ece6', ears: 'floppy', acc: null, accColor: null, fact: 'На нём удобно сидеть. Если он не против.', photo: null },
  { id: 'iriska', name: 'Ириска', body: '#f0c674', ear: '#d9a53f', muzzle: '#fff1dd', ears: 'floppy', acc: 'bandana', accColor: '#4dab9a', fact: 'Прилипает лапками прямо к сердцу.', photo: null },
  { id: 'tuchka', name: 'Тучка', body: '#c9dff2', ear: '#9fc2e0', muzzle: '#eef6fc', ears: 'floppy', acc: null, accColor: null, fact: 'Если её обнять — идёт дождь из конфетти.', photo: null },
  { id: 'gvozdik', name: 'Гвоздик', body: '#d9b183', ear: '#b98a5e', muzzle: '#fff1dd', ears: 'pointy', acc: null, accColor: null, fact: 'Очень прямой и честный пёс.', photo: null },
  { id: 'zefir', name: 'Зефир', body: '#ffffff', ear: '#f6c6cf', muzzle: '#ffffff', ears: 'floppy', acc: 'bow', accColor: '#f2a0b5', fact: 'Мягче всех на свете. Проверено.', photo: null },
  { id: 'luna', name: 'Луна', body: '#6b719e', ear: '#4d5279', muzzle: '#aab0d4', ears: 'floppy', acc: 'hat', accColor: '#f2c94c', fact: 'Выходит играть, когда все ложатся спать.', photo: null },
  { id: 'volt', name: 'Вольт', body: '#f7d354', ear: '#e0b52e', muzzle: '#fdf3cf', ears: 'pointy', acc: 'bandana', accColor: '#4dab9a', fact: 'Заряжается от обнимашек.', photo: null },
  { id: 'joy', name: 'Джой', body: '#d98d5e', ear: '#b96a43', muzzle: '#ffe8d6', ears: 'floppy', acc: 'bandana', accColor: '#7cb56b', fact: 'Его хвост никогда не останавливается.', photo: null },
  { id: 'baron', name: 'Барон', body: '#8a5a3b', ear: '#6e4429', muzzle: '#e0c39e', ears: 'floppy', acc: 'bow', accColor: '#7a2e2e', fact: 'Носит бабочку и знает все таблицы умножения.', photo: null },
  { id: 'nochka', name: 'Ночка', body: '#7d7290', ear: '#5d5370', muzzle: '#b5abc6', ears: 'floppy', acc: null, accColor: null, fact: 'Тихая, как шёпот, тёплая, как плед.', photo: null },
  { id: 'zolotik', name: 'Золотик', body: '#f5c542', ear: '#e0a52e', muzzle: '#fff1dd', ears: 'floppy', acc: 'hat', accColor: '#e2574c', fact: 'Говорят, приносит удачу на контрольных.', photo: null },
  { id: 'avrora', name: 'Аврора', body: '#a8d8e8', ear: '#7fb8d8', muzzle: '#e8f7fc', ears: 'floppy', acc: 'bow', accColor: '#f2a0b5', fact: 'Её шерсть переливается, как северное сияние.', photo: null },
];

// редкость по позиции в коллекции
DOGS.forEach((d, i) => {
  d.rarity = i < 12 ? 'common' : i < 18 ? 'rare' : 'legendary';
});

export function unlockedCount(mastered) {
  return THRESHOLDS.filter((t) => mastered >= t).length;
}

export function nextDog(mastered) {
  const i = THRESHOLDS.findIndex((t) => mastered < t);
  if (i === -1) return null;
  return { dog: DOGS[i], index: i, left: THRESHOLDS[i] - mastered };
}
