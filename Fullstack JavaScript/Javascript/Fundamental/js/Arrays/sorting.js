const numbers = [2, 4, 1, 3, 5];

numbers.sort();
console.log(numbers);

const books = [
  { id: 3, title: "Book C" },
  { id: 1, title: "Book A" },
  { id: 2, title: "Book B" },
];

books.sort(function (a, b) {
  // a < b => -1
  // a > b => 1
  // a === b => 0

  if (a.id < b.id) return -1;
  if (a.id > b.id) return 1;
  return 0;
});

console.log(books);

// books.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
books[0].title = "book A";
books.sort(function (a, b) {
  const titleA = a.title.toLowerCase();
  const titleB = b.title.toLowerCase();
  if (titleA < titleB) return -1;
  if (titleA > titleB) return 1;
  return 0;
});
console.log(books);

// descending
books.sort((a,b) => a.title.toLowerCase() > b.title.toLocaleLowerCase() ? -1 : 0);
console.log(books)
