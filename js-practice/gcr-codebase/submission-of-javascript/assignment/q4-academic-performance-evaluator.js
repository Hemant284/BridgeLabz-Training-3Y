"use strict";

const marks = [88, 91, 76, 84, 79];
if (marks.length !== 5 || marks.some((mark) => !Number.isFinite(mark) || mark < 0 || mark > 100)) {
  throw new RangeError("Provide valid marks from 0 to 100 for five subjects.");
}

const totalMarks = marks.reduce((total, mark) => total + mark, 0);
const average = totalMarks / marks.length;
const percentage = (totalMarks / (marks.length * 100)) * 100;
const failedSubject = marks.some((mark) => mark < 35);
const result =
  failedSubject || percentage < 50
    ? "Detained"
    : percentage >= 85
      ? "Promoted with Distinction"
      : "Promoted";

console.log(`Average: ${average.toFixed(2)}; Percentage: ${percentage.toFixed(2)}%`);
console.log(result);
