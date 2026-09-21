const numbers = [1, 2, 3, 4, 5];
const letters = ["a", "b", "c", "d", "e"];

const combined = [...numbers, "f", ...letters];
console.log(combined); // [1, 2, 3, 4, 5, "f", "a", "b", "c", "d", "e"]

const combined2 = [...combined];
console.log(combined2); // [1, 2, 3, 4, 5, "f", "a", "b", "c", "d", "e"]
