"use strict";

function showMessageWithBug() {
  try {
    greeting = "Welcome";
    console.log(greeting);
  } catch (error) {
    console.error(`Strict mode caught an undeclared variable: ${error.message}`);
  }
}

function showMessageFixed() {
  const greeting = "Welcome";
  console.log(greeting);
}

showMessageWithBug();
showMessageFixed();

// For the debugger exercise, set a breakpoint inside showMessageFixed and add
// `greeting` to Watch; inspect the Call Stack while stepping through the call.
