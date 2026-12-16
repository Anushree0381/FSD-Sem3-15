const fs = require('fs');


fs.writeFileSync('student.txt', 'Name: Disha\nAge: 18');

console.log("File created successfully.");


let data = fs.readFileSync('student.txt', 'utf8');

console.log("\nFile Content:");
console.log(data);


fs.appendFileSync('student.txt', '\nCourse: CSE');

console.log("\nFile updated successfully.");


data = fs.readFileSync('student.txt', 'utf8');

console.log("\nUpdated File Content:");
console.log(data);

// DELETE
fs.unlinkSync('student.txt');

console.log("\nFile deleted successfully.");
