/* eslint-disable no-console */
import Team from './js/Team';
import canIterate from './js/canIterate';

// === Демонстрация Team (Генераторы) ===
console.log('--- Team Generator Demo ---');

const char1 = {
  name: 'Лучник', type: 'Bowman', attack: 40, defence: 10,
};
const char2 = {
  name: 'Маг', type: 'Magician', attack: 20, defence: 40,
};

const team = new Team();
team.add(char1);
team.add(char2);

for (const char of team) {
  console.log(char);
}

// === Демонстрация canIterate (Задача со звёздочкой) ===
console.log('\n--- canIterate Demo ---');

console.log('new Map():', canIterate(new Map())); // true
console.log('new Set():', canIterate(new Set())); // true
console.log('null:', canIterate(null)); // false
console.log('10:', canIterate(10)); // false
console.log('"Netology":', canIterate('Netology')); // true
