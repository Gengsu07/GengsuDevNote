const numbers = [1, -1, 3, 4, 5];

//every
const allPositive = numbers.every(function (number) {
  return number > 0;
});

numbers.every();
console.log(allPositive); //true

//some
const atLeastOnePositive = numbers.some(function (number) {
  return number > 0;
});
