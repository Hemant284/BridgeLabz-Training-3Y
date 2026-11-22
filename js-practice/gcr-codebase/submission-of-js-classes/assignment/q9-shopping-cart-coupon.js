"use strict";

class Cart {
  constructor() {
    this.items = [];
  }

  addItem(name, price, quantity) {
    if (!Number.isFinite(price) || price < 0 || !Number.isInteger(quantity) || quantity <= 0) {
      throw new Error("Item price and quantity must be valid positive values.");
    }
    this.items.push({ name, price, quantity });
  }

  getTotal() {
    return this.items.reduce((total, item) => total + item.price * item.quantity, 0);
  }

  applyCoupon(couponCode) {
    const match = /^(?:SAVE|DISC)(\d{1,2})$/.exec(couponCode);
    if (!match) throw new Error("Coupon must match SAVE20 or DISC10 format.");

    const discountPercent = Number(match[1]);
    if (discountPercent > 100) throw new Error("Coupon discount cannot exceed 100%.");
    return this.getTotal() * (1 - discountPercent / 100);
  }
}

const cart = new Cart();
cart.addItem("Keyboard", 80, 1);
cart.addItem("Notebook", 5, 3);
console.log(`Cart total: $${cart.getTotal().toFixed(2)}`);

try {
  console.log(`After SAVE20: $${cart.applyCoupon("SAVE20").toFixed(2)}`);
} catch (error) {
  console.error(error.message);
}
