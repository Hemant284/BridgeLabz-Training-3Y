"use strict";

const requestedRows = Number(process.argv[2]);
const rowLimit = Number.isInteger(requestedRows) && requestedRows > 0 ? requestedRows : 5;

console.log(`Pyramid (${rowLimit} rows):`);
for (let rowNumber = 1; rowNumber <= rowLimit; rowNumber += 1) {
  console.log("* ".repeat(rowNumber).trimEnd());
}

// With `var`, the loop variable is function-scoped and shared by callbacks.
const varCallbacks = [];
for (var varRow = 1; varRow <= 3; varRow += 1) {
  varCallbacks.push(() => varRow);
}
console.log("var loop callback values:", varCallbacks.map((callback) => callback()));

// `let` creates a fresh binding per iteration, so each callback remembers its row.
const letCallbacks = [];
for (let letRow = 1; letRow <= 3; letRow += 1) {
  letCallbacks.push(() => letRow);
}
console.log("let loop callback values:", letCallbacks.map((callback) => callback()));

// Put a breakpoint in either loop and watch the row variable change per iteration.
