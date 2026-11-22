"use strict";

const rawData = [
  '{"user":"Alex","age":25}',
  '{"id":2}',
  "{invalid}",
  '{"user":"Mina","age":"22"}',
];
const cleanUsers = [];
const auditErrors = [];

rawData.forEach((jsonLine, index) => {
  const lineNumber = index + 1;
  try {
    const parsedValue = JSON.parse(jsonLine);
    if (!parsedValue.user || parsedValue.age === undefined) {
      throw new Error("Required user or age key is missing.");
    }

    const age = Number(parsedValue.age);
    if (!Number.isFinite(age)) {
      throw new Error("Age must be a valid number.");
    }

    cleanUsers.push({ user: parsedValue.user, age });
  } catch (error) {
    auditErrors.push({ line: lineNumber, message: error.message });
  }
});

console.log("Clean users:", cleanUsers);
console.log("Audit errors:", auditErrors);
console.log("Users under 18:", cleanUsers.filter((user) => user.age < 18));

// Set a breakpoint in the loop and step into JSON.parse to observe the catch path.
