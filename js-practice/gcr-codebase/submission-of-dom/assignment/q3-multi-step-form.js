(() => {
  const steps = Array.from(document.querySelectorAll("#multi-step-form .form-step"));
  const stepIndicator = document.querySelector("#step-indicator");
  const backButton = document.querySelector("#step-back");
  const nextButton = document.querySelector("#step-next");
  const summary = document.querySelector("#form-summary");
  let currentStep = 0;

  function showStep() {
    steps.forEach((step, index) => {
      step.hidden = index !== currentStep;
    });
    backButton.hidden = currentStep === 0;
    nextButton.textContent = currentStep === steps.length - 1 ? "Finish" : "Next";
    stepIndicator.textContent = `Step ${currentStep + 1} of ${steps.length}`;
    steps[currentStep].querySelector("input").focus();
  }

  function validateCurrentStep() {
    const activeStep = steps[currentStep];
    const input = activeStep.querySelector("input");
    const error = activeStep.querySelector("[data-step-error]");
    const isValid = input.value.trim() !== "" && input.checkValidity();
    error.textContent = isValid ? "" : input.validationMessage || "Please complete this field.";
    return isValid;
  }

  nextButton.addEventListener("click", () => {
    if (!validateCurrentStep()) return;

    if (currentStep < steps.length - 1) {
      currentStep += 1;
      showStep();
      return;
    }

    const formData = new FormData(document.querySelector("#multi-step-form"));
    summary.textContent = `Complete! Name: ${formData.get("name")}; Email: ${formData.get("email")}.`;
    summary.hidden = false;
    steps.forEach((step) => {
      step.hidden = true;
    });
    backButton.hidden = true;
    nextButton.hidden = true;
    stepIndicator.textContent = "All steps complete";
  });

  backButton.addEventListener("click", () => {
    if (currentStep === 0) return;
    currentStep -= 1;
    showStep();
  });

  steps.forEach((step) => {
    step.querySelector("input").addEventListener("input", () => {
      step.querySelector("[data-step-error]").textContent = "";
    });
  });
})();
