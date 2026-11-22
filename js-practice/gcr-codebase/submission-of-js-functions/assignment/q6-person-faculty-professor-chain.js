"use strict";

function Person(name) {
  this.name = name;
}

Person.prototype.introduce = function () {
  return `Person: ${this.name}`;
};

function Faculty(name, department) {
  Person.call(this, name);
  this.department = department;
}

Faculty.prototype = Object.create(Person.prototype);
Faculty.prototype.constructor = Faculty;
Faculty.prototype.describeDepartment = function () {
  return `Department: ${this.department}`;
};

function Professor(name, department, subject) {
  Faculty.call(this, name, department);
  this.subject = subject;
}

Professor.prototype = Object.create(Faculty.prototype);
Professor.prototype.constructor = Professor;
Professor.prototype.teach = function () {
  return `Teaches: ${this.subject}`;
};

const professor = new Professor("Dr. Rao", "Engineering", "JavaScript");
console.log(professor.introduce());
console.log(professor.describeDepartment());
console.log(professor.teach());
console.log("Prototype chain:", professor instanceof Professor, professor instanceof Faculty, professor instanceof Person);
