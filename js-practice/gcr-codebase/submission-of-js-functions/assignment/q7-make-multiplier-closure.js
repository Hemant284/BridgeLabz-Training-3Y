"use strict";

function makeMultiplier(multiplier) {
  // The returned function retains access to multiplier after this call finishes.
  return function (number) {
    return number * multiplier;
  };
}

const triple = makeMultiplier(3);
console.log("3 × 5 =", triple(5));
