let numbers = [1, 2, 3, 4, 5];
let another = numbers;

// numbers = [];
// console.log(numbers);
// console.log(another);

// numbers.length = 0; // Clear the array
// console.log(numbers);

// numbers.splice(0, numbers.length);
// console.log(numbers);
// console.log(another);

while (numbers.length > 0) numbers.pop();

console.log(numbers);
console.log(another);
