"use strict";

const scores = Array.from({ length: 8 }, () => Math.floor(Math.random() * 71) + 30);
const curvedScores = scores.map((score) => Math.min(score, 100));
const highestScore = Math.max(...curvedScores);
const lowestScore = Math.min(...curvedScores);
const averageScore = curvedScores.reduce((total, score) => total + score, 0) / curvedScores.length;
const passingScores = curvedScores.filter((score) => score >= 50);

console.log("Scores:", curvedScores);
console.log(`Highest: ${highestScore}; Lowest: ${lowestScore}`);
console.log(`Average: ${averageScore.toFixed(2)}`);
console.log(`Students passed: ${passingScores.length} of ${curvedScores.length}`);
