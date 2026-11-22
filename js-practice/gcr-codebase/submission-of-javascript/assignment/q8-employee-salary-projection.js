"use strict";

let salary = 60000;
const annualIncrementPercent = 5;
const projection = [];

for (let year = 1; year <= 5; year += 1) {
  salary *= 1 + annualIncrementPercent / 100;
  salary = Math.round(salary * 100) / 100;
  projection.push({ year, salary });
}

console.table(projection);
