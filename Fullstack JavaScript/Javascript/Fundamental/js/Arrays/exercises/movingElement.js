const numbers = [1, 2, 3, 4, 5];

function move(arr, fromIndex, offsetIndex) {
  const output = [...arr];
  const toIndex = fromIndex + offsetIndex;
  const offsetLeft = fromIndex !== 0 ? -1 * fromIndex : 0;
  const offsetRight = output.lenght - (fromIndex + 1);
  if (
    fromIndex < 0 ||
    fromIndex >= output.length ||
    offsetIndex < offsetLeft ||
    offsetIndex > offsetRight
  )
    throw RangeError("Invalid index");

  // elemen to move
  const element = output[fromIndex];

  // remove element from original position
  output.splice(fromIndex, 1);
  output.splice(toIndex, 0, element);

  return output;
}
console.log(numbers);
console.log(move(numbers, 2, -2));
// [1, 2, 4, 3, 5]
