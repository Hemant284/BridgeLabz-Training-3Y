"use strict";

const user = { name: "John", email: "john@mail.com", age: 21 };

if (typeof document === "undefined") {
  user.name = "Jordan";
  user.email = "jordan@mail.com";
  user.age = 22;
  console.log("Updated user:", user);
} else {
  const userForm = document.querySelector("#user-update-form");
  const userDetails = document.querySelector("#user-details");
  userForm.elements.name.value = user.name;
  userForm.elements.email.value = user.email;
  userForm.elements.age.value = String(user.age);
  userDetails.textContent = JSON.stringify(user, null, 2);

  userForm.addEventListener("submit", (event) => {
    event.preventDefault();
    user.name = userForm.elements.name.value.trim();
    user.email = userForm.elements.email.value.trim();
    user.age = Number(userForm.elements.age.value);
    userDetails.textContent = JSON.stringify(user, null, 2);
  });
}
