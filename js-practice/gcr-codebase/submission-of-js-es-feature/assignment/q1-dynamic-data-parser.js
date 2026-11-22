"use strict";

const apiData = ["25", "true", "false", "NaN", " ", "100px", "3.14", null, undefined];
const validNumericData = [];
const invalidNumericData = [];
const conversionReport = [];

for (const value of apiData) {
  const numericValue = Number(value);
  const isBlankString = typeof value === "string" && value.trim() === "";
  const isValidNumber = value !== null && value !== undefined && !isBlankString && Number.isFinite(numericValue);
  const row = {
    original: String(value),
    number: Number.isNaN(numericValue) ? "NaN" : numericValue,
    boolean: Boolean(value),
    string: String(value),
    validNumber: isValidNumber,
  };

  conversionReport.push(row);
  if (isValidNumber) {
    validNumericData.push(numericValue);
  } else {
    invalidNumericData.push(value);
  }
}

console.log("Conversion report:");
console.table(conversionReport);
console.log("Valid numeric data:", validNumericData);
console.log("Invalid numeric data:", invalidNumericData);
