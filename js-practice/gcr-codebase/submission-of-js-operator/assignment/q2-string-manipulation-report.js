"use strict";

const originalProductName = " wireless headphones PRO ";
const trimmedName = originalProductName.trim().toLowerCase();
const titleCasedName = trimmedName
  .split(/\s+/)
  .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ");
const formattedProductName = titleCasedName.replace(/\bPro\b/, "Pro Edition");

console.log(`Cleaned title: ${formattedProductName}`);
console.log(`Title length: ${formattedProductName.length}`);
