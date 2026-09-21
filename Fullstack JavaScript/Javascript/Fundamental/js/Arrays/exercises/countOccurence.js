const numbers = [1, 2, 3, 4, 5];

function countOccurences(arr, num) {
  //   let count = 0;
  //   for (let item of arr) {
  //     if (item === num) count++;
  //   }
  //   return count;
  return arr.reduce((acc, cur) => {
    if (cur === num) acc++;
    return acc;
  }, 0);
}

console.log(countOccurences(numbers, -1));
