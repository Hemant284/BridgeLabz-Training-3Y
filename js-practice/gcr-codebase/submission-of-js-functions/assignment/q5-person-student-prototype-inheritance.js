"use strict";

function Person(name) {
  this.name = name;
}

Person.prototype.describePerson = function () {
  return `Name: ${this.name}`;
};

function Student(name, branch) {
  Person.call(this, name);
  this.branch = branch;
}

Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

Student.prototype.describeStudent = function () {
  return `${this.describePerson()}, Branch: ${this.branch}`;
};

const student = new Student("Diya", "Computer Science");
console.log(student.describeStudent());
console.log("Student inherits Person:", student instanceof Person);
