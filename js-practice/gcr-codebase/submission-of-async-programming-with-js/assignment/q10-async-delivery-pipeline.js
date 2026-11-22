"use strict";

function completeDeliveryStep(stepName, delayMessage) {
  const delay = 1000 + Math.floor(Math.random() * 1001);

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.15) {
        reject(new Error(`${stepName} failed.`));
        return;
      }

      resolve(delayMessage);
    }, delay);
  });
}

async function runPipeline() {
  const steps = [
    { name: "takeOrder", message: "Step 1: Order taken" },
    { name: "prepare", message: "Step 2: Food prepared" },
    { name: "pack", message: "Step 3: Package ready" },
    { name: "dispatch", message: "Step 4: Out for delivery" },
  ];

  console.log("Start Pipeline");

  try {
    // Await each Promise so the next delivery stage starts only after this one succeeds.
    for (const step of steps) {
      await completeDeliveryStep(step.name, step.message);
      console.log(step.message);
    }

    await completeDeliveryStep("deliver", "Delivery completed!");
    console.log("Delivery completed!");
  } catch (error) {
    console.error("Pipeline failed!", error.message);
  }
}

runPipeline();
