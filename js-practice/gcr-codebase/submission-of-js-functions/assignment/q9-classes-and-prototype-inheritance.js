"use strict";

function Person(name) {
  this.name = name;
}

Person.prototype.describePerson = function () {
  return `Name: ${this.name}`;
};

function StudentWithPrototype(name, branch) {
  Person.call(this, name);
  this.branch = branch;
}

StudentWithPrototype.prototype = Object.create(Person.prototype);
StudentWithPrototype.prototype.constructor = StudentWithPrototype;
StudentWithPrototype.prototype.describeStudent = function () {
  return `${this.describePerson()}, Branch: ${this.branch}`;
};

class PersonClass {
  constructor(name) {
    this.name = name;
  }

  describePerson() {
    return `Name: ${this.name}`;
  }
}

class StudentClass extends PersonClass {
  constructor(name, branch) {
    super(name);
    this.branch = branch;
  }

  describeStudent() {
    return `${this.describePerson()}, Branch: ${this.branch}`;
  }
}

const prototypeStudent = new StudentWithPrototype("Kabir", "Mechanical");
const classStudent = new StudentClass("Kabir", "Mechanical");
console.log("Prototype version:", prototypeStudent.describeStudent());
console.log("Class version:", classStudent.describeStudent());
