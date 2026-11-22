"use strict";

const courseName = "JavaScript";
const completedLessons = 12;
const isEnrolled = true;
const topics = ["scope", "functions", "classes"];
const learner = { name: "Diya", level: "beginner" };
const missingValue = null;
let notAssigned;

const typeReport = [
  { label: "String", value: courseName, type: typeof courseName },
  { label: "Number", value: completedLessons, type: typeof completedLessons },
  { label: "Boolean", value: isEnrolled, type: typeof isEnrolled },
  { label: "Array", value: topics.join(", "), type: Array.isArray(topics) ? "array" : typeof topics },
  { label: "Object", value: JSON.stringify(learner), type: typeof learner },
  { label: "Null", value: missingValue, type: missingValue === null ? "null" : typeof missingValue },
  { label: "Undefined", value: notAssigned, type: typeof notAssigned },
];

console.table(typeReport);
