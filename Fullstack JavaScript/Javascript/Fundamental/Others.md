```table-of-contents
title: 
style: nestedList # TOC style (nestedList|nestedOrderedList|inlineFirstLevel)
minLevel: 0 # Include headings from the specified level
maxLevel: 0 # Include headings up to the specified level
includeLinks: true # Make headings clickable
debugInConsole: false # Print debug info in Obsidian console
```
## Arrow function
> deklarasi function ES6

[GeeksforGeeks](https://www.geeksforgeeks.org/arrow-functions-in-javascript/)
- tanpa kata function
- gunakan () jika tidak ada parameter
- bisa tanpa () jika hanya 1 parameter
- gunakan => untuk menuju function body
- jika function body hanya 1 baris bisa langsung tanpa {}
- dan jika return sesuatu bisa tanpa kata return
```javascript
const check2 = books.find((book) => {
  return book.title === "a" && book.id === 1;
});

const check2 = books.find(book => book.title === "a" && book.id === 1);
```

## Method Chaining
> menggabungkan beberapa method dengan melanjutkan hasil metode sebelumnya ke metode setelahnya.

```javascript
// chain dengan metode lain
const numbers = [1, 2, 3, 4, 5];
const items = numbers
  .filter((n) => n > 0)
  .map((n) => ({ value: n }))
  .sort((a, b) => (a.value > b.value ? 1 : a.value < b.value ? -1 : 0))
  .map((item) => item.value);

console.log(items);
```
