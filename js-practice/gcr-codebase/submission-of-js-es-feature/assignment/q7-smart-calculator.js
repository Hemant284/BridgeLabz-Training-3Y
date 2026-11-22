"use strict";

class InvalidOperationError extends Error {
  constructor(operation) {
    super(`Unsupported operation: ${operation}`);
    this.name = "InvalidOperationError";
  }
}

function calculate(operation, firstNumber, secondNumber) {
  switch (operation) {
    case "add":
      return firstNumber + secondNumber;
    case "divide":
      if (secondNumber === 0) throw new RangeError("Cannot divide by zero.");
      return firstNumber / secondNumber;
    case "power":
      return firstNumber ** secondNumber;
    case "root":
      if (firstNumber < 0) throw new RangeError("Cannot find a real square root of a negative number.");
      return Math.sqrt(firstNumber);
    case "subtract":
      return firstNumber - secondNumber;
    default:
      throw new InvalidOperationError(operation);
  }
}

const operations = ["add", "divide", "power", "root", "subtract"];
const firstNumber = 25;
const secondNumber = 0;

for (const operation of operations) {
  try {
    console.log(`${firstNumber} ${operation} ${secondNumber} = ${calculate(operation, firstNumber, secondNumber)}`);
  } catch (error) {
    console.error(`${operation} failed: ${error.message}`);
  }
}

try {
  calculate("modulo", firstNumber, secondNumber);
} catch (error) {
  console.error(`Invalid operation: ${error.message}`);
}
