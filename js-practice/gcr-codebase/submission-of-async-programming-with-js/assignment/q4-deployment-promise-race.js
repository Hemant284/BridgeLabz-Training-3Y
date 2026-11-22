"use strict";

function deployToServer(serverName, responseDelay) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.2) {
        reject(new Error(`${serverName} deployment failed.`));
        return;
      }

      resolve(`${serverName} responded`);
    }, responseDelay);
  });
}

const serverAResponse = deployToServer("Server A", 2000);
const serverBResponse = deployToServer("Server B", 3000);

Promise.all([serverAResponse, serverBResponse])
  .then(() => console.log("Deployment completed for all servers"))
  .catch((error) => console.error(`Not all deployments completed: ${error.message}`));

Promise.race([serverAResponse, serverBResponse])
  .then((response) => console.log(`Fastest response: ${response}`))
  .catch((error) => console.error(`Fastest response failed: ${error.message}`));
