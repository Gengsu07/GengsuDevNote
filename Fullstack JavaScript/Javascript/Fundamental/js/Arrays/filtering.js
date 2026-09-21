const numbers = [1, -2, 3, -4, 5];

const negative = numbers.filter(function (number) {
  return number < 0;
});
console.log(negative); // [-2, -4]

const positive = numbers.filter((n) => n > 0);
console.log(positive);
