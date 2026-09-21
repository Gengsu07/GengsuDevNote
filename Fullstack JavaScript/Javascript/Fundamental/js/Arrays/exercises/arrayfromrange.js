function arrayFromRange(min, max) {
  if (min > max) return [];

  const result = [];
  for (let i = min; i <= max; i++) {
    result.push(i);
  }
  return result;
}

const arrays = arrayFromRange(-10, -4);
console.log(arrays); // Output: [1, 2, 3, 4]
