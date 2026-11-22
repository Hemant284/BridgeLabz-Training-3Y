"use strict";

function processFeedback(feedback) {
  const normalizedFeedback = feedback.toLowerCase();
  const wordCount = feedback.trim().split(/\s+/).filter(Boolean).length;
  const containsNegativeWord =
    normalizedFeedback.includes("bad") || normalizedFeedback.includes("poor");

  console.log(`Feedback: ${feedback}`);
  console.log(`Word count: ${wordCount}`);
  console.log(containsNegativeWord ? "Needs Improvement" : "Positive Feedback");
}

processFeedback("Great product! Fast delivery and amazing sound quality!");
processFeedback("Poor packaging, but the product is good.");
