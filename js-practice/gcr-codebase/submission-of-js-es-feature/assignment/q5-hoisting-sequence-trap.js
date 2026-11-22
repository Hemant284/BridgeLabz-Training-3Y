"use strict";

console.log("Original sequence:");
function runOriginalSequence() {
  console.log("score before assignment:", score);
  announce();
  var score = 50;
  function announce() {
    console.log("Game started");
  }
  let status = "ready";
  startGame();
  function startGame() {
    console.log("status:", status);
  }
}

runOriginalSequence();

// `var score` is hoisted and initialized to undefined; function declarations
// are available before their source location. `status` is in the TDZ only
// until its declaration executes, and startGame runs after that declaration.
const score = 50;
const status = "ready";
function announceGame() {
  console.log("Game started");
}
function startReadyGame() {
  console.log("status:", status);
}

console.log("Fixed sequence:");
console.log("score:", score);
announceGame();
startReadyGame();

// Arrow functions are expressions, so initialize them before calling them.
const announceWithArrow = () => console.log("Arrow: Game started");
announceWithArrow();
