"use strict";

function runCallbackStage(stageName, callback) {
  setTimeout(() => {
    console.log(`Callback pipeline: ${stageName}`);
    callback();
  }, 1000);
}

console.log("Starting nested-callback pipeline");
runCallbackStage("design", () => {
  runCallbackStage("build", () => {
    runCallbackStage("test", () => {
      runCallbackStage("deploy", () => {
        runCallbackStage("celebrate", () => {
          console.log("Callback pipeline complete.");
          runAsyncPipeline();
        });
      });
    });
  });
});

function runAsyncStage(stageName) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`Async pipeline: ${stageName}`);
      resolve();
    }, 1000);
  });
}

async function runAsyncPipeline() {
  // async/await keeps each dependency in a readable, top-to-bottom sequence.
  await runAsyncStage("design");
  await runAsyncStage("build");
  await runAsyncStage("test");
  await runAsyncStage("deploy");
  await runAsyncStage("celebrate");
  console.log("Async pipeline complete.");
}
