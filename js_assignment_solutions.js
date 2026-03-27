// Exercise 1
let thisIsANewVariable = 10;
if (thisIsANewVariable == 10) {
}

// Exercise 2
let myString = `Hello, world!`;
let myFloat = 3.14;
let myBoolean = true;

console.log(myString, myFloat, myBoolean);

// Exercise 3
// currentScore tracks the player's progress during the current session
let currentScore = 95;

// Exercise 4
console.log('100' == 100);
console.log('100' === 100);

// Exercise 5
let isWeekend = false;
let schedule;
schedule = isWeekend ? "Day off" : "Work day";
console.log(schedule);

// Exercise 6
let userAge = 16;
if (userAge >= 18) {
  console.log("Access Granted");
} else {
  console.log("Access Denied");
}

// Exercise 7
let hasPermission = true;
let itemCount = 3;
if (hasPermission && itemCount < 5) {
  console.log("Ready to process");
}

// Exercise 8
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

// Exercise 9
for (let i = 0; i < 10; i++) {
  if (i === 7) {
    break;
  }
  console.log(i);
}

// Exercise 10
let counter = 10;
do {
  console.log("Running once");
} while (counter < 10);

// Exercise 11
function calculateArea(width, height) {
  return width * height;
}
let resultArea = calculateArea(5, 10);
console.log(resultArea);

// Exercise 12
let fruitList = ['Apple', 'Banana'];
fruitList.push('Grape');
fruitList.shift();
console.log(fruitList.indexOf('Banana'));

// Exercise 13
// slice produces a shallow copy, so nested objects are still shared by reference
let originalData = [1, 2, 3, { name: "Alice" }];
let clonedData = originalData.slice();
console.log(clonedData);

// Exercise 14
function Animal(species, sound) {
  this.species = species;
  this.sound = sound;
}

// Exercise 15
let dog = new Animal("Canine", "Woof");
let cat = new Animal("Feline", "Meow");
let animalArray = [dog, cat];
console.log(animalArray);
