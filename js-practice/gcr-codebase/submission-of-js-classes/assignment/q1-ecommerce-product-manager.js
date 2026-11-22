"use strict";

class Product {
  constructor(id, name, price, category) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.category = category;
  }

  applyDiscount(percent) {
    if (percent < 0 || percent > 100) {
      throw new RangeError("Discount must be between 0 and 100 percent.");
    }
    return this.price * (1 - percent / 100);
  }

  displayDetails() {
    return `#${this.id} ${this.name} (${this.category}) - $${this.price.toFixed(2)}`;
  }
}

const products = [
  new Product(1, "Keyboard", 1250, "Accessories"),
  new Product(2, "Notebook", 120, "Stationery"),
  new Product(3, "Monitor", 8400, "Electronics"),
];

products.forEach((product) => {
  console.log(product.displayDetails());
  console.log(`  10% discount price: $${product.applyDiscount(10).toFixed(2)}`);
});

console.log("Products over $1,000:");
products
  .filter((product) => product.price > 1000)
  .forEach((product) => console.log(product.displayDetails()));
