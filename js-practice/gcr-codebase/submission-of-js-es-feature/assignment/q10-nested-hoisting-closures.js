"use strict";

function outerFunction() {
  console.log("Outer count before assignment:", count);
  var count = 5;

  function innerFunction() {
    console.log("Inner count before assignment:", count);
    var count = 10;
  }

  innerFunction();

  const innerArrow = () => {
    console.log("Arrow's local count before assignment:", arrowCount);
    var arrowCount = 10;
  };
  innerArrow();
}

outerFunction();

// The outer and inner calls have separate function scopes. Each `var` is
// hoisted within its own function and initialized to undefined before assignment.
// The inner arrow has its own function execution scope too; arrows inherit `this`,
// but `var` declarations are still local to that arrow function.
// Place breakpoints in outerFunction and innerFunction to watch the call stack:
// outerFunction -> innerFunction, then outerFunction -> innerArrow.
