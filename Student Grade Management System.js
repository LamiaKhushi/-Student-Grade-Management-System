const prompt = require("prompt-sync")();

let shown = false;
do {
  console.log("\nWelcome to Student Grade Management System");
  shown = true;
} while (!shown);

let students = [];

function calculateGrade(marks) {
  if (marks >= 90) return "A+";
  else if (marks >= 80) return "A";
  else if (marks >= 70) return "B";
  else if (marks >= 60) return "C";
  else if (marks >= 50) return "D";
  else return "F";
}

let n = parseInt(prompt("Enter number of students: "));
for (let i = 0; i < n; i++) {
  let name = prompt(`Enter name of student ${i + 1}: `);
  let marks = parseInt(prompt(`Enter marks of ${name}: `));
  let grade = calculateGrade(marks);
  students.push({ name, marks, grade });
}

console.log("\nAll Students:");
for (let i = 0; i < students.length; i++) {
  console.log(`${students[i].name} | Marks: ${students[i].marks} | Grade: ${students[i].grade}`);
}

let passedStudents = students.filter(function (st) {
  return st.grade !== "F";
});

console.log("\nPassed Students:");
for (let i = 0; i < passedStudents.length; i++) {
  console.log(`${passedStudents[i].name} | Marks: ${passedStudents[i].marks} | Grade: ${passedStudents[i].grade}`);
}

let topper = students.reduce((prev, curr) => (prev.marks > curr.marks ? prev : curr));

let i = 0, total = 0;
while (i < students.length) {
  total += students[i].marks;
  i++;
}
let average = (() => total / students.length)();

console.log("\nMenu:");
console.log("1. Show All Students");
console.log("2. Show Topper Details");
console.log("3. Show Passed Students");
console.log("4. Show Total and Average");

let choice = parseInt(prompt("Enter your choice: "));
switch (choice) {
  case 1:
    for (let i = 0; i < students.length; i++) {
      console.log(`${students[i].name} | Marks: ${students[i].marks} | Grade: ${students[i].grade}`);
    }
    break;
  case 2:
    console.log(`${topper.name} | Marks: ${topper.marks} | Grade: ${topper.grade}`);
    break;
  case 3:
    for (let i = 0; i < passedStudents.length; i++) {
      console.log(`${passedStudents[i].name} | Marks: ${passedStudents[i].marks} | Grade: ${passedStudents[i].grade}`);
    }
    break;
  case 4:
    console.log(`Total Marks: ${total}`);
    console.log(`Average Marks: ${average.toFixed(2)}`);
    break;
  default:
    console.log("Invalid choice!");
}
