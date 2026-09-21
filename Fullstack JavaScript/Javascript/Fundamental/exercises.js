let gengsu = {
  name: "Gengsu",
  age: 29,
};

console.log(gengsu);

for (let key in gengsu) {
  console.log(key, gengsu[key]);
}

let warna = ["red", "green", "blue"];
for (let index in warna) {
  console.log(index, warna[index]);
}

// 2 ways of Accessing
let name = gengsu.name;
let age = gengsu["age"];

console.log(name, age);

// array
let colors = ["red", "green", "blue"];
console.log(warna);

// Accessing array elements
let firstColor = warna[0];
warna[0] = "yellow"; // Changing the first element
console.log(firstColor, warna);

function greet(firstName, lastName) {
  console.log("Hello " + firstName + lastName);
}
greet("sugeng", "wahyudi");

// equality
console.log(1 === 1);
console.log(1 === "1");
console.log(true === 1);
console.log(true === "true");
console.log(false == 0);

let a = "blue";
let b = "red";

let temp = a;
a = b;
b = temp;

console.log(a);
console.log(b);

let hour = 10;
if (hour >= 6 && hour < 12) {
  console.log("Good Morning!");
} else if (hour >= 12 && hour <= 18) {
  console.log("Good Afternoon!");
} else {
  console.log("Good evening");
}

// max of two numbers
function maxOfTwoNumbers(x, y) {
  return x > y ? x : y;
}
console.log("-----MAx OF TWO-----");
console.log(maxOfTwoNumbers(10, 20)); // 20

// fizzbuzz

function fizzBuzz(input) {
  if (typeof input != "number") {
    return "Not a number";
  }
  if (input % 3 === 0 && input % 5 === 0) return "fizzbuzz";
  if (input % 5 === 0) return "buzz";
  if (input % 3 == 0) return "fizz";
  return input;
}
console.log(fizzBuzz(15)); // fizzbuzz
console.log(fizzBuzz(10)); // buzz
console.log(fizzBuzz(7)); // 7
console.log(fizzBuzz("hello")); // Not a number

// Demerits points
console.log("-----CHECK SPEED-----");
checkSpeed(72); // Points: 2

function checkSpeed(speed) {
  // buat const agar jelas dan mudah diubah jika di codebase sering digunakan
  const speedLimit = 70;
  const kmPerPoint = 5;

  // gunakan if kemudian return sehingga codeblock dibawahnya tidak perlu dicek/ekseskusi
  if (speed < speedLimit + kmPerPoint) {
    console.log("Ok");
    return;
  }
  if (speed > speedLimit) {
    // gunakan const untuk nilai yang tidak berubah
    const points = Math.floor((speed - speedLimit) / kmPerPoint);
    if (points <= 12) console.log("Points: " + points);
    else console.log("License suspended");
  }
}

function showNumbers(limit) {
  for (let i = 0; i <= limit; i++) {
    if (i % 2 === 0) console.log(i + " EVEN");
    else console.log(i + " ODD");
  }
}
console.log("-----SHOW NUMBERS-----");
showNumbers2(10);

function showNumbers2(limit) {
  for (let i = 0; i <= limit; i++) {
    const message = i % 2 == 0 ? i + " EVEN" : i + " ODD";
    console.log(message);
  }
}

function countTruthty(array) {
  let count = 0;
  for (let i = 0; i < array.length; i++) {
    if (array[i]) count++;
  }
  return count;
}

console.log("-----COUNT TRUTHY-----");
const arrayCheck = ["", 4, "dda", undefined, null];
console.log(countTruthty(arrayCheck));

console.log("---SHOW Object Properties---");
function showStringProperties(obj) {
  for (let key in obj)
    if (typeof obj[key] === "string") console.log(key + " : " + obj[key]);
}

const movie = {
  title: "Abcas",
  year: 2019,
  duration: 342,
  author: "Gengsu",
};
showStringProperties(movie);

console.log("---sum factor of---");
function sumFactorOf(limit) {
  const factoOf1 = 3;
  const factoOf2 = 5;
  let sum = 0;

  if (limit / factoOf1 === 0 || limit / factoOf2 === 0) return;
  for (let i = 0; i <= limit; i++)
    if (i % factoOf1 === 0 || i % factoOf2 === 0) sum += i;
  return sum;
}

console.log(sumFactorOf(10));

console.log("-----GRADE----");

function getGrade(grades) {
  const average = calculateAverage(grades);

  if (average >= 90) return "A";
  if (average >= 80) return "B";
  if (average >= 70) return "C";
  if (average >= 60) return "D";
  return "F";
}

function calculateAverage(numbers) {
  let sum = 0;
  for (let value of numbers) sum += value;
  const average = sum / numbers.length;
  return average;
}
let grade = getGrade([70, 100, 90, 95, 85, 80, 100]);
console.log(grade);

// SHOW STARS
console.log("----SHOW STARS----");
function showStars(stars) {
  for (let i = 1; i <= stars; i++) {
    let pattern = "";
    for (let j = 1; j <= i; j++) pattern += "*";
    console.log(pattern);
  }
}
showStars(10);

/// Prime Numbers
console.log("----PRIME NUMBERS----");
function showPrimeNumber(limit) {
  for (let number = 1; number <= limit; number++) {
    let factors = 0;
    for (let i = 1; i <= number; i++) {
      if (number % i === 0) factors++;
    }
    if (factors === 2) console.log(number);
  }
}

function showPrimeNumbers(limit) {
  for (let number = 2; number < limit; number++) {
    let isPrime = true;
    for (let faktor = 2; faktor < number; faktor++) {
      if (number % faktor === 0) {
        isPrime = false;
        break;
      }
    }
    if (isPrime) console.log(number);
  }
}

function showPrimeNumbers2(limit) {
  for (let number = 2; number < limit; number++) {
    if (isPrime(number)) console.log(number);
  }
}

function isPrime(number) {
  for (let faktor = 2; faktor < number; faktor++)
    if (number % faktor === 0) return false;

  return true;
}

showPrimeNumbers2(20);

console.log("Factory Functions");
function createCircle(radius) {
  return {
    radius,
    draw() {
      console.log("draw");
    },
  };
}
let circle1 = createCircle(1);
let circle2 = createCircle(7);

console.log(circle1.radius);
circle2.draw();

console.log("Constructor Functions");

function Circle(radius) {
  this.radius = radius;
  this.draw = function () {
    console.log("draw");
  };
}
let circle3 = new Circle(5);
console.log(circle3.radius);
circle3.draw();

let x = 5;
let y = x; // primitive type, value is copied
x = 10;
console.log(x, y);

let z = { value: 5 };
let w = z; // reference type, value is copied
w.value = 10;
console.log(z.value, w.value); //10 10

let myRoom = {
  name: "My Room",
  size: 20,
  isClean: true,
  items: ["bed", "desk", "chair"],
};
for (let key in myRoom) {
  console.log(key, myRoom[key]);
}
let myRoomKeys = Object.keys(myRoom);
console.log(myRoomKeys); // ['name', 'size', 'isClean', 'items']
let myRoomValues = Object.values(myRoom);
console.log(myRoomValues); // ['My Room', 20, true, Array(3)]
let myRoomEntries = Object.entries(myRoom);
console.log(myRoomEntries); // [Array(2), Array(2), Array(2), Array(2)]

for (let entry of Object.entries(myRoom)) {
  console.log(entry); // ['name', 'My Room'], ['size', 20], ['isClean', true], ['items', Array(3)]
}
if ("size" in myRoom) console.log(myRoom["size"]);
