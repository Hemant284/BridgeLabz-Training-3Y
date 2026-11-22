"use strict";

console.log("Start");

setTimeout(() => {
  console.log("Macrotask: setTimeout callback");
}, 0);

Promise.resolve().then(() => {
  console.log("Microtask: Promise.then callback");
});

console.log("Synchronous log");
console.log("End");

// After synchronous code ends, JavaScript drains the microtask queue before
// starting the next macrotask, so the Promise callback runs before setTimeout.
