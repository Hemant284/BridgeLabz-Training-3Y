"use strict";

const monthlyExpenses = [
  { category: "Food", amount: 12500 },
  { category: "Travel", amount: 6200 },
  { category: "Rent", amount: 18000 },
  { category: "Bills", amount: 3400 },
  { category: "Leisure", amount: 2500 },
];

const totalBeforeTax = monthlyExpenses.reduce((total, expense) => total + expense.amount, 0);
const averageExpense = totalBeforeTax / monthlyExpenses.length;
let totalAfterTax = totalBeforeTax;
totalAfterTax += totalAfterTax * 0.1;

console.log(`Total expenses: $${totalBeforeTax.toFixed(2)}`);
console.log(`Average expense: $${averageExpense.toFixed(2)}`);
console.log(`Total after 10% tax: $${totalAfterTax.toFixed(2)}`);
