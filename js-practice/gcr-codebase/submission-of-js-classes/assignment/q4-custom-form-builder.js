"use strict";

class FormBuilder {
  constructor(fields) {
    this.fields = fields;
    this.container = null;
  }

  render(container) {
    this.container = container;
    const fieldMarkup = this.fields
      .map(
        (field) => `
          <label for="builder-${field.name}">${field.label}</label>
          <input id="builder-${field.name}" name="${field.name}" type="${field.type}" required>
        `,
      )
      .join("");

    // The form markup is built from this assignment's fixed field configuration.
    container.innerHTML = `<form id="built-form">${fieldMarkup}<button type="submit">Submit</button></form>`;
  }

  getFormData() {
    const form = this.container?.querySelector("form");
    if (!form) throw new Error("Render the form before requesting its data.");
    return Object.fromEntries(new FormData(form).entries());
  }
}

if (typeof document === "undefined") {
  console.log("FormBuilder is ready to create a form in a browser.");
} else {
  const formBuilder = new FormBuilder([
    { name: "username", type: "text", label: "Username" },
    { name: "email", type: "email", label: "Email" },
  ]);
  const container = document.querySelector("#generated-form-container");
  formBuilder.render(container);

  container.addEventListener("submit", (event) => {
    if (event.target.id !== "built-form") return;
    event.preventDefault();
    document.querySelector("#generated-form-result").textContent = JSON.stringify(formBuilder.getFormData(), null, 2);
  });
}
