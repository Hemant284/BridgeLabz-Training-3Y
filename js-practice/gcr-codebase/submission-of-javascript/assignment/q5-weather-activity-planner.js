"use strict";

const temperature = 22;
const isRaining = false;
const windSpeed = 8;
let activitySuggestion;

if (isRaining) {
  activitySuggestion = "Stay indoors with hot coffee.";
} else if (temperature > 35) {
  activitySuggestion = "Go swimming.";
} else if (temperature < 15 && windSpeed > 20) {
  activitySuggestion = "Too cold and windy — stay home.";
} else {
  activitySuggestion = "Perfect day for a walk.";
}

const shouldStayIndoors = isRaining || (temperature < 15 && windSpeed > 20);
console.log(activitySuggestion);
console.log(`Outdoor activity recommended: ${!shouldStayIndoors}`);
