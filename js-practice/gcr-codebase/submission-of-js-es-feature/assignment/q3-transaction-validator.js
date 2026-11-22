"use strict";

class TransactionValidationError extends Error {
  constructor(message, category) {
    super(message);
    this.name = "TransactionValidationError";
    this.category = category;
  }
}

const transactions = [
  { id: 1, amount: 2000 },
  { id: 2, amount: -500 },
  { id: 3 },
  null,
];
const validTransactions = [];
const invalidTransactions = [];

for (const transaction of transactions) {
  try {
    // Set a breakpoint here to inspect each record before validation.
    if (transaction === null) {
      throw new TransactionValidationError("Transaction entry is null.", "null-entry");
    }
    if (transaction.id === undefined || transaction.amount === undefined) {
      throw new TransactionValidationError("Transaction is missing an id or amount.", "missing-data");
    }
    if (transaction.amount < 0) {
      throw new TransactionValidationError("Transaction amount cannot be negative.", "negative-amount");
    }
    validTransactions.push(transaction);
  } catch (error) {
    invalidTransactions.push({
      transaction,
      category: error.category || "unexpected",
      message: error.message,
    });
  }
}

console.log("Valid transactions:", validTransactions);
console.log("Invalid transactions:", invalidTransactions);
console.log(`Successful: ${validTransactions.length}; failed: ${invalidTransactions.length}`);
