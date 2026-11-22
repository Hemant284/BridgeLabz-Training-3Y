"use strict";

function runCoffeeStep(stepName) {
  const delay = 1000 + Math.floor(Math.random() * 1001);

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.2) {
        reject(new Error(`${stepName} failed.`));
        return;
      }

      console.log(`${stepName} complete.`);
      resolve();
    }, delay);
  });
}

function boilWater() {
  return runCoffeeStep("Boiling water");
}

function brewCoffee() {
  return runCoffeeStep("Brewing coffee");
}

function pourCoffee() {
  return runCoffeeStep("Pouring coffee into a cup");
}

boilWater()
  .then(() => brewCoffee())
  .then(() => pourCoffee())
  .then(() => console.log("Coffee ready for the team!"))
  .catch((error) => console.error(`Coffee process stopped: ${error.message}`));
