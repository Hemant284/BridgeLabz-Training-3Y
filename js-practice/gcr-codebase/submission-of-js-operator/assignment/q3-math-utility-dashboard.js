"use strict";

const x = 16.75;
const roundedValue = Math.round(x);
const squareRoot = Math.sqrt(x);
const cubedValue = Math.pow(x, 3);
const randomValue = Math.floor(Math.random() * 41) + 10;

console.log(`Math Utility Dashboard
Input: ${x}
Rounded: ${roundedValue}
Square root: ${squareRoot.toFixed(2)}
Power of 3: ${cubedValue.toFixed(2)}
Random integer (10-50): ${randomValue}`);
