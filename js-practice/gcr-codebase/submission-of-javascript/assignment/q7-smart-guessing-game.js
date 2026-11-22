"use strict";

const secretNumber = Math.floor(Math.random() * 50) + 1;
const userGuess = 27;

if (userGuess === secretNumber) {
  console.log("Correct guess!");
} else if (Math.abs(userGuess - secretNumber) <= 3) {
  console.log(`Very close! The secret number was ${secretNumber}.`);
} else if (userGuess > secretNumber) {
  console.log(`Too high. The secret number was ${secretNumber}.`);
} else {
  console.log(`Too low. The secret number was ${secretNumber}.`);
}
