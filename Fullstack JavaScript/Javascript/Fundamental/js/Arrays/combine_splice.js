let numbers = [1, 2, 3, 4, 5];
let letters = ["a", "b", "c", "d", "e"];

// concat
// menghasilkan array baru
let combined = numbers.concat(letters);
console.log(combined);
// [1, 2, 3, 4, 5, 'a', 'b', 'c', 'd', 'e']

// slice
// slice(start?: number, end?: number)
let sliced = combined.slice(2, 4);
console.log(sliced);
// [3, 4]

//diubah
numbers[0] = 10;
console.log(numbers);
console.log(combined);

let object1 = [{ name: "John" }];
let combined2 = object1.concat(letters);
console.log(combined2);
// [{name: "John"}, 'a', 'b', 'c', 'd', 'e']

// object1 diubah maka combined2 juga berubah
object1[0].name = "Doe";
console.log(combined2);
// [{name: "Doe"}, 'a', 'b', 'c', 'd', 'e']
