const movies = [
  { title: "a", year: 2018, rating: 4.5 },
  { title: "b", year: 2018, rating: 4.7 },
  { title: "c", year: 2018, rating: 3 },
  { title: "d", year: 2017, rating: 4.5 },
];

// year > 2018
// rating  > 4
// sort by rating in descending order
// get the title

const titles = movies
  .filter((item) => item.year === 2018 && item.rating > 4)
  .sort((a,b) => b.rating - a.rating)
  .map((item) => item.title);
console.log(titles);


// .sort((a, b) => (a.rating > b.rating ? -1 : a.rating < b.rating ? 1 : 0))