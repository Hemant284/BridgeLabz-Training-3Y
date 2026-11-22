"use strict";

console.log("Q1. Student Result Processing");

class Student {
  constructor(name, marks) {
    this.name = name;
    this.marks = marks;
  }

  calculateAverage() {
    if (this.marks.length === 0) {
      throw new Error(`Cannot calculate an average for ${this.name}: no marks provided.`);
    }

    return this.marks.reduce((total, mark) => total + mark, 0) / this.marks.length;
  }

  getGrade() {
    const average = this.calculateAverage();
    if (average >= 90) return "A";
    if (average >= 80) return "B";
    if (average >= 70) return "C";
    return "F";
  }
}

const students = [
  new Student("Aarav", [92, 88, 95]),
  new Student("Diya", [81, 79, 84]),
  new Student("Kabir", [65, 72, 68]),
];

students.forEach((student) => {
  console.log(`${student.name}: average ${student.calculateAverage().toFixed(2)}, grade ${student.getGrade()}`);
});

console.log("\nQ2. Online Food Ordering");

const menu = [
  { name: "Burger", price: 8.5 },
  { name: "Pizza", price: 12 },
  { name: "Salad", price: 6.25 },
];

function calculateBill(orderItems) {
  const prices = orderItems.map((itemName) => {
    const item = menu.find((menuItem) => menuItem.name === itemName);
    if (!item) {
      throw new Error(`"${itemName}" is not available on the menu.`);
    }
    return item.price;
  });

  return prices.reduce((total, price) => total + price, 0);
}

[
  ["Burger", "Salad"],
  ["Burger", "Sushi"],
].forEach((order) => {
  try {
    console.log(`Order ${order.join(", ")}: $${calculateBill(order).toFixed(2)}`);
  } catch (error) {
    console.log(`Unable to place order: ${error.message}`);
  }
});

console.log("\nQ3. Product Discount System");

function Product(name, price) {
  this.name = name;
  this.price = price;
}

Product.prototype.applyDiscount = function (percent) {
  if (percent < 0 || percent > 100) {
    throw new RangeError("Discount must be between 0 and 100 percent.");
  }
  return this.price * (1 - percent / 100);
};

const products = [
  new Product("Keyboard", 80),
  new Product("Headphones", 120),
  new Product("Monitor", 250),
];

products.forEach((product, index) => {
  const discount = [10, 15, 20][index];
  console.log(`${product.name}: $${product.price.toFixed(2)} -> $${product.applyDiscount(discount).toFixed(2)} (${discount}% off)`);
});
console.log("Abstraction: applyDiscount() hides the discount calculation behind one simple operation.");

console.log("\nQ4. Employee Inheritance");

class Employee {
  constructor(name, department) {
    this.name = name;
    this.department = department;
  }

  work() {
    return `${this.name} is working in ${this.department}.`;
  }
}

class Manager extends Employee {
  work() {
    return `${this.name} is managing the ${this.department} team.`;
  }
}

const team = [
  new Employee("Maya", "Engineering"),
  new Manager("Rohan", "Sales"),
];

team.forEach((member) => console.log(member.work()));

console.log("\nQ5. Ride-Sharing Application");

class User {
  constructor(name, rating) {
    this.name = name;
    this.rating = rating;
  }
}

class Driver extends User {
  constructor(name, rating, vehicle, vehicleNumber) {
    super(name, rating);
    this.vehicle = vehicle;
    this.vehicleNumber = vehicleNumber;
  }
}

class Trip {
  constructor(fromLocation, toLocation, distance) {
    this.fromLocation = fromLocation;
    this.toLocation = toLocation;
    this.distance = distance;
  }

  calculateFare() {
    if (typeof this.distance !== "number" || !Number.isFinite(this.distance) || this.distance < 0) {
      throw new Error("Trip distance must be a non-negative number.");
    }
    const baseFare = 3;
    const farePerKilometer = 2;
    return baseFare + this.distance * farePerKilometer;
  }
}

const rider = new User("Anaya", 4.8);
const driver = new Driver("Vikram", 4.9, "Hatchback", "MH-12-AB-1234");
console.log(`Rider ${rider.name} booked ${driver.vehicle} ${driver.vehicleNumber}.`);

[
  new Trip("Home", "Office", 12),
  new Trip("Home", "Airport", -3),
  new Trip("Home", "Station"),
].forEach((trip) => {
  try {
    console.log(`${trip.fromLocation} to ${trip.toLocation}: $${trip.calculateFare().toFixed(2)}`);
  } catch (error) {
    console.log(`Unable to calculate fare: ${error.message}`);
  }
});

console.log("\nQ6. E-Commerce Inventory System");

const inventory = [
  { id: 1, name: "Notebook", category: "Stationery", price: 3, stock: 4 },
  { id: 2, name: "Pen Set", category: "Stationery", price: 8, stock: 20 },
  { id: 3, name: "Mug", category: "Kitchen", price: 12, stock: 3 },
  { id: 4, name: "Bottle", category: "Kitchen", price: 18, stock: 10 },
];

function getLowStockProducts(items) {
  return items.filter((product) => product.stock <= 5);
}

function sortProductsByPrice(items) {
  return [...items].sort((first, second) => first.price - second.price);
}

function calculateTotalInventoryValue(items) {
  return items.reduce((total, product) => total + product.price * product.stock, 0);
}

function groupByCategory(items) {
  return items.reduce((groups, product) => {
    if (!groups[product.category]) {
      groups[product.category] = [];
    }
    groups[product.category].push(product);
    return groups;
  }, {});
}

console.log("Low stock:", getLowStockProducts(inventory).map((product) => product.name).join(", "));
console.log("Sorted by price:", sortProductsByPrice(inventory).map((product) => product.name).join(", "));
console.log(`Total inventory value: $${calculateTotalInventoryValue(inventory).toFixed(2)}`);
console.log("Grouped by category:", Object.keys(groupByCategory(inventory)).join(", "));

console.log("\nQ7. Banking Application");

class BankAccount {
  #balance = 0;

  deposit(amount) {
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new Error("Deposit amount must be a positive number.");
    }
    this.#balance += amount;
  }

  withdraw(amount) {
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new Error("Withdrawal amount must be a positive number.");
    }
    if (amount > this.#balance) {
      throw new Error("Insufficient balance.");
    }
    this.#balance -= amount;
  }

  getBalance() {
    return this.#balance;
  }
}

const account = new BankAccount();
account.deposit(500);
account.deposit(250);
account.withdraw(100);
console.log(`Balance after valid transactions: $${account.getBalance().toFixed(2)}`);

try {
  account.withdraw(1000);
} catch (error) {
  console.log(`Withdrawal declined: ${error.message}`);
}

console.log("\nQ8. Movie Ticket Booking System");

class MovieTicket {
  constructor(movieName, seatNo, price) {
    this.movieName = movieName;
    this.seatNo = seatNo;
    this.price = price;
  }
}

MovieTicket.prototype.printTicket = function () {
  console.log(`Ticket: ${this.movieName}, seat ${this.seatNo}, base price $${this.price.toFixed(2)}`);
};

class OnlineTicket extends MovieTicket {
  constructor(movieName, seatNo, price, convenienceFee) {
    super(movieName, seatNo, price);
    this.convenienceFee = convenienceFee;
  }

  getTotalAmount() {
    return this.price + this.convenienceFee;
  }
}

const onlineTicket = new OnlineTicket("The Sky", "B12", 14, 2);
onlineTicket.printTicket();
console.log(`Online total: $${onlineTicket.getTotalAmount().toFixed(2)}`);
console.log(`Prototype chain works: ${MovieTicket.prototype.isPrototypeOf(onlineTicket)}`);

console.log("\nQ9. Fitness App Analytics");

class FitnessAnalytics {
  constructor(workouts) {
    if (!Array.isArray(workouts) || workouts.length === 0) {
      throw new Error("Workout dataset must contain at least one entry.");
    }
    this.workouts = workouts;
  }

  getActiveUsers() {
    return this.workouts.filter((workout) => workout.steps > 7000);
  }

  getAverageCalories() {
    return this.workouts.reduce((total, workout) => total + workout.calories, 0) / this.workouts.length;
  }

  getUserSummary() {
    return this.workouts.map(
      (workout) => `${workout.user} walked ${workout.steps} steps and burned ${workout.calories} calories.`,
    );
  }
}

const fitness = new FitnessAnalytics([
  { user: "A", steps: 8000, calories: 300 },
  { user: "B", steps: 12000, calories: 500 },
  { user: "C", steps: 4000, calories: 200 },
]);

console.log("Active users:", fitness.getActiveUsers().map((workout) => workout.user).join(", "));
console.log(`Average calories: ${fitness.getAverageCalories().toFixed(2)}`);
fitness.getUserSummary().forEach((summary) => console.log(summary));

try {
  new FitnessAnalytics([]);
} catch (error) {
  console.log(`Unable to analyze workouts: ${error.message}`);
}
