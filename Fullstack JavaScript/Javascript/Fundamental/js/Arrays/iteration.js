const numbers = [1, 2, 3, 4, 5];

// value
for (let number of numbers) {
  console.log(number); // 1, 2, 3, 4, 5
}

// index
for (let index in numbers) {
  console.log(index); // 0, 1, 2, 3, 4
}
// entries
for (let [index, number] of numbers.entries()) {
  console.log(index, number); // 0 1, 1 2, 2 3, 3 4, 4 5
}

// for Each
numbers.forEach(function (number) {
  console.log(number); // 1, 2, 3, 4, 5
});

// diringkas dgn arrow function
numbers.forEach((number) => console.log(number));

// forEach with index
numbers.forEach((number, index) => console.log(index, number));
// 0 1, 1 2, 2 3, 3 4, 4 5
