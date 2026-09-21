const numbers = [1, 2, 3, 4, 5];

// cara lama: menggunakan for loop
let sum = 0;
for (let item of numbers) {
  sum += item;
}
console.log(sum);

// cara baru: menggunakan reduce
sum = numbers.reduce((accum, current) => {
  return accum + current;
}, 0);
console.log(sum);

// initial value diatas = 0 ,
// jika tidak diset maka otomatis elemen pertama menjadi initial value
sum = numbers.reduce((accum, current) => accum + current);
console.log(sum);

// non number
const fruits = ["apple", "banana", "cherry"];
const fruitCounts = fruits.reduce((acc, fruit) => {
  acc[fruit] = fruit.length;
  return acc;
}, {});
console.log(fruitCounts);
// Result: { apple: 5, banana: 6, cherry: 6 }

const people = [
  { name: "Alice", age: 25, city: "NYC" },
  { name: "Bob", age: 30, city: "LA" },
  { name: "Charlie", age: 35, city: "NYC" },
];

const groupedByCity = people.reduce((acc, person) => {
  if (!acc[person.city]) {
    acc[person.city] = [];
  }
  acc[person.city].push(person.name);
  return acc;
}, {});
console.log(groupedByCity);
// Result: { NYC: [{Alice}, {Charlie}], LA: [{Bob}] }

const nested = [["a", "b"], ["c", "d"], ["e"]];
const flattened = nested.reduce((acc, arr) => acc.concat(arr), []);
console.log(flattened);
// Result: ['a', 'b', 'c', 'd', 'e']

const items = ["Home", "About", "Contact"];
const nav =
  items.reduce((acc, item) => {
    return acc + `<li><a href="#${item.toLowerCase()}">${item}</a></li>`;
  }, "<ul>") + "</ul>";
console.log(nav);
// Result: '<ul><li><a href="#home">Home</a></li>...'

const letters = ["a", "b", "a", "c", "b", "a"];
const counts = letters.reduce((acc, letter) => {
  acc[letter] = (acc[letter] || 0) + 1;
  return acc;
}, {});
console.log(counts);
// Result: { a: 3, b: 2, c: 1 }
