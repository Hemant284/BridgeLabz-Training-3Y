"use strict";

const numbers = [];
for (let number = 1; number <= 30; number += 1) {
  numbers.push(number);
}

const classifications = [];
for (const number of numbers) {
  let classification;
  if (number % 3 === 0 && number % 5 === 0) {
    classification = "FizzBuzz";
  } else if (number % 2 === 0) {
    classification = "Even";
  } else {
    classification = "Odd";
  }
  classifications.push({ number, classification });
}

console.table(classifications);
