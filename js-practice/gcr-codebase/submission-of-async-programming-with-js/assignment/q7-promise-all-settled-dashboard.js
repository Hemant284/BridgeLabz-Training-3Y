"use strict";

function loadDashboardModule(moduleName, delay) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.3) {
        reject(new Error(`${moduleName} could not be loaded.`));
        return;
      }

      resolve(`${moduleName} Loaded`);
    }, delay);
  });
}

function loadProfile() {
  return loadDashboardModule("Profile", 2000);
}

function loadPosts() {
  return loadDashboardModule("Posts", 1500);
}

function loadMessages() {
  return loadDashboardModule("Messages", 1000);
}

async function loadDashboard() {
  const startTime = Date.now();
  const moduleNames = ["Profile", "Posts", "Messages"];
  const results = await Promise.allSettled([loadProfile(), loadPosts(), loadMessages()]);

  results.forEach((result, index) => {
    if (result.status === "fulfilled") {
      console.log(`${moduleNames[index]} succeeded: ${result.value}`);
    } else {
      console.error(`${moduleNames[index]} failed: ${result.reason.message}`);
    }
  });

  console.log(`Total loading time: ${Date.now() - startTime} ms`);
}

loadDashboard();
