function exceptSimple(arrBase, arrToExcept) {
  const filtered = [];
  for (let item of arrBase) {
    if (!arrToExcept.includes(item)) filtered.push(item);
  }
  return filtered;
}

function except(arrBase, arrToExcept) {
  const filtered = arrBase.filter((item) => !arrToExcept.includes(item));
  return filtered;
}

const numbers = [1, -2, 3, -4, 5];
const negative = numbers.filter((number) => number < 0);
console.log(negative); // [-2, -4]

const filteredSimple = exceptSimple(numbers, negative);
const filtered = except(numbers, negative);
console.log(filteredSimple);
console.log(filtered);
