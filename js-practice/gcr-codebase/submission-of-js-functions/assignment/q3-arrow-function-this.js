"use strict";

const user = {
  name: "Maya",
  // An arrow function captures the surrounding `this`, not the containing object.
  showName: () => console.log("Arrow function name:", this.name),
  showNameWithMethod: function () {
    console.log("Normal method name:", this.name);
  },
};

user.showName();
console.log("The arrow's lexical this has no user.name property, so the value is undefined.");
user.showNameWithMethod();
