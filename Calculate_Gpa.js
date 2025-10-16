const input = require("prompt-sync")();

const grade = input("Enter your grade (A+, A, A-, B, C, D, F): ").trim().toUpperCase();

let gpa;

switch (grade) {
  case "A+":
    gpa = 4.0;
    break;
  case "A":
    gpa = 3.75;
    break;
  case "A-":
    gpa = 3.5;
    break;
  case "B":
    gpa = 3.0;
    break;
  case "C":
    gpa = 2.5;
    break;
  case "D":
    gpa = 2.0;
    break;
  case "F":
    gpa = 0.0;
    break;
  default:
    console.log("Invalid grade entered!");
    gpa = null;
}

if (gpa !== null) {
  console.log(`Your GPA is: ${gpa}`);
}
