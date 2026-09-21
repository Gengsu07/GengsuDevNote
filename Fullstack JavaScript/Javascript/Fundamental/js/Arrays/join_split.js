let words = ["Hello", "World", "from", "JavaScript"];

// join(separator?: string | undefined): string
let joinedString = words.join("-");
console.log(joinedString);
// Output: "Hello-World-from-JavaScript"

// split
// split(splitter: { [Symbol.split](string: string, limit?: number): string[]; }, limit?: number): string[]
const message = "Hello from Me";
const messageSplit = message.split(" ", 2);
console.log(messageSplit);
