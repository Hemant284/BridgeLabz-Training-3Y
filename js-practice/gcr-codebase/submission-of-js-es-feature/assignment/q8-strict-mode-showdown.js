"use strict";

try {
  const sloppyDemo = new Function(
    "first",
    "second",
    "total = 10; return { argumentValue: second, deleted: delete total };",
  );
  console.log("Without strict mode:", sloppyDemo(5, 10));
  delete globalThis.total;
} catch (error) {
  console.error("Sloppy-mode demonstration error:", error.message);
}

try {
  // Duplicate parameter names are a syntax error when a function is strict.
  const duplicateParameters = new Function("a", "a", '"use strict"; return a;');
  duplicateParameters(5, 10);
} catch (error) {
  console.log(`Strict duplicate parameters: ${error.name}`);
}

try {
  const strictUndeclaredAssignment = new Function('"use strict"; total = 10;');
  strictUndeclaredAssignment();
} catch (error) {
  console.log(`Strict undeclared assignment: ${error.name}`);
}

try {
  const strictDelete = new Function('"use strict"; let total = 10; delete total;');
  strictDelete();
} catch (error) {
  console.log(`Strict delete binding: ${error.name}`);
}

function correctedDemo(first, second) {
  const total = first + second;
  return { first, second, total };
}

console.log("Correct ES6 version:", correctedDemo(5, 10));
