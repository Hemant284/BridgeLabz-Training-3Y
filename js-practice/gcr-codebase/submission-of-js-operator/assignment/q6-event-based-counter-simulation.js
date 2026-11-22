"use strict";

function createCounter() {
  let count = 0;

  function increment() {
    count += 1;
    console.log(`Increment click: ${count}`);
  }

  function decrement() {
    count -= 1;
    console.log(`Decrement click: ${count}`);
  }

  function simulateClicks() {
    increment();
    increment();
    decrement();
  }

  simulateClicks();
  return count;
}

console.log("Final count:", createCounter());
