function sumArray(...source) {
  const isArray = Array.isArray(source);
  //   console.log(isArray);
  //   console.log(source);
  if (isArray && Array.isArray(source[0])) {
    return source[0].reduce((accum, current) => accum + current);
  } else {
    return source.reduce((accum, current) => accum + current);
  }
}

console.log(sumArray([1, 2, 3, 4])); // returns 10
console.log(sumArray(1, 2, 3, 45));
