"use strict";

const purchaseAmount = 7200;
let discountRate = 0;

if (purchaseAmount >= 10000) {
  discountRate = 25;
} else if (purchaseAmount >= 5000) {
  discountRate = 15;
} else if (purchaseAmount >= 2000) {
  discountRate = 5;
}

const finalAmount = Math.round(purchaseAmount * (1 - discountRate / 100));
console.log(`Original amount: $${purchaseAmount}`);
console.log(`Discount: ${discountRate}%`);
console.log(`Final amount: $${finalAmount}`);
