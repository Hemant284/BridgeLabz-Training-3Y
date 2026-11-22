"use strict";

const cart = [
  { item: "Laptop", category: "electronics", price: 45000 },
  { item: "Shoes", category: "fashion", price: 2500 },
  { item: "Book", category: "education", price: 600 },
];

function calculateDiscountedTotal(cartItems) {
  const originalTotal = cartItems.reduce((total, product) => total + product.price, 0);
  const discountedSubtotal = cartItems.reduce((total, product) => {
    let itemDiscount = 0;
    if (product.category === "electronics") itemDiscount = 0.1;
    else if (product.category === "fashion") itemDiscount = 0.05;
    return total + product.price * (1 - itemDiscount);
  }, 0);
  const overallDiscount = originalTotal > 50000 ? 0.05 : 0;

  return {
    originalTotal,
    discountedSubtotal,
    overallDiscount,
    finalTotal: discountedSubtotal * (1 - overallDiscount),
  };
}

const normalCartResult = calculateDiscountedTotal(cart);
console.log("Provided cart:", normalCartResult);

// Add an item to demonstrate the extra overall discount above the threshold.
const highValueCart = [...cart, { item: "Camera", category: "electronics", price: 5000 }];
console.log("Cart over $50,000:", calculateDiscountedTotal(highValueCart));
