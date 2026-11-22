"use strict";

const firstNumber = Math.floor(Math.random() * 20) + 1;
const secondNumber = Math.floor(Math.random() * 20) + 1;
const possibleOperators = ["+", "-", "*", "/"];
const operator = possibleOperators[Math.floor(Math.random() * possibleOperators.length)];
let answer;

switch (operator) {
  case "+":
    answer = firstNumber + secondNumber;
    break;
  case "-":
    answer = firstNumber - secondNumber;
    break;
  case "*":
    answer = firstNumber * secondNumber;
    break;
  case "/":
    answer = Number((firstNumber / secondNumber).toFixed(2));
    break;
  default:
    throw new Error(`Unknown operator: ${operator}`);
}

console.log(`Question: ${firstNumber} ${operator} ${secondNumber}`);
console.log(`Correct answer: ${answer}`);
