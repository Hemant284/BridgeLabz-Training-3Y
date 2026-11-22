"use strict";

function Car(brand, model) {
  this.brand = brand;
  this.model = model;
}

Car.prototype.getDetails = function () {
  return `${this.brand} ${this.model}`;
};

const firstCar = new Car("Toyota", "Corolla");
const secondCar = new Car("Honda", "Civic");

console.log(firstCar.getDetails());
console.log(secondCar.getDetails());
console.log("Shared method:", firstCar.getDetails === secondCar.getDetails);
