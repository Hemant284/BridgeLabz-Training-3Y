"use strict";

// Predicted order:
// Script start
// Script end
// Promise callback
// Timeout callback
// Synchronous logs run immediately; Promise reactions are microtasks and are
// drained before the timer callback, which is queued as a macrotask.
console.log("Script start");
setTimeout(() => console.log("Timeout callback"), 0);
Promise.resolve().then(() => console.log("Promise callback"));
console.log("Script end");
