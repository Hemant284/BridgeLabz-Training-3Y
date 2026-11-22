"use strict";

const personAge = 19;
const isCitizen = true;
let serviceEligibility;

// Ages 18-20 overlap between the prompt's "all services" and "vote only"
// conditions; the more specific "vote only" case is applied first.
if (isCitizen) {
  if (personAge >= 21) {
    serviceEligibility = "Eligible for all services.";
  } else if (personAge >= 18) {
    serviceEligibility = "Eligible to vote only.";
  } else {
    serviceEligibility = "Not eligible yet.";
  }
} else {
  if (personAge >= 18) {
    serviceEligibility = "Only age criteria met.";
  } else {
    serviceEligibility = "Not eligible yet.";
  }
}

console.log(serviceEligibility);
