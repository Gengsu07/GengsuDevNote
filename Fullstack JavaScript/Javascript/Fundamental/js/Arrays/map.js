const numbers = [1, 5, 4, 3, 2, -6];

// map to string/html
const list = numbers.map((number) => "<li>" + number + "</li>");
const ul = "<ul>" + list.join("") + "</ul>";
console.log(ul);

//map to object
// return object di arrow function pakai ( ) biar tdk dianggap sebagai blok kode
const object = numbers.map((number) => ({ value: number }));

console.log(object);

// chain dengan metode lain
const items = numbers
  .filter((n) => n > 0)
  .map((n) => ({ value: n }))
  .sort((a, b) => (a.value > b.value ? 1 : a.value < b.value ? -1 : 0))
  .map((item) => item.value);

console.log(items);
