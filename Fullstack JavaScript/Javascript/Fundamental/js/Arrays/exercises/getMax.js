const numbers = [6, 1, 2, 3, 4, 5];

function getMax(arr) {
  let max = undefined;
  for (let item of arr) if (item > max || max === undefined) max = item;
  return max;
}

function getMax1(arr) {
  if (arr.length === 0) return undefined;
  return arr.reduce((max, current) => (current > max ? current : max));
}
console.log(getMax([]));
console.log(getMax1(numbers));
console.log(getMax1([]));
