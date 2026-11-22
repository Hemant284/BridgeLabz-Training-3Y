"use strict";

class Employee {
  constructor(id, name, department, salary) {
    this.id = id;
    this.name = name;
    this.department = department;
    this.salary = salary;
  }

  getAnnualSalary() {
    return this.salary * 12;
  }

  applyBonus(percent) {
    return this.getAnnualSalary() * (1 + percent / 100);
  }
}

const employees = [
  new Employee(1, "Aarav", "Engineering", 65000),
  new Employee(2, "Diya", "Design", 58000),
  new Employee(3, "Kabir", "Finance", 72000),
  new Employee(4, "Maya", "Support", 49000),
  new Employee(5, "Rohan", "Engineering", 81000),
];

employees.forEach((employee) => {
  console.log(
    `${employee.name} (${employee.department}): annual salary $${employee.getAnnualSalary().toFixed(2)}`,
  );
});

const annualPayoutWithBonus = employees.reduce((total, employee) => total + employee.applyBonus(5), 0);
console.log(`Total annual payout including 5% bonus: $${annualPayoutWithBonus.toFixed(2)}`);
