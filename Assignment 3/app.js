// Task 1

// Ask username for name and age
// let username = prompt("Please enter your name:");
// let age = prompt("Please enter your age:");

// // Display a welcome message
// alert(`Welcome, ${username}! You are ${age} years old.`);

// // Print in console
// console.log("Name:", username);
// console.log("Age:", age);

// Task 2

// Student Grades
// function checkGrade(marks) {
//     if (marks >= 80) {
//         console.log("Grade: A");
//     } else if (marks >= 70) {
//         console.log("Grade: B");
//     } else if (marks >= 60) {
//         console.log("Grade: C");
//     } else if (marks >= 50) {
//         console.log("Pass");
//     } else {
//         console.log("Fail");
//     }
// }

// // Example usage
// let marks = prompt("Please enter your marks:");
// checkGrade(marks);

// // Function call
// checkGrade(85); // Example call with marks 85
// checkGrade(72); // Example call with marks 72
// checkGrade(65); // Example call with marks 65
// checkGrade(45); // Example call with marks 45


// Task 3

// console.log("Even Numbers from 1 to 50:");
// for (let i = 2; i <= 50; i += 2) {
//     console.log(i);
// }


// Task 4

// console.log("Reverse counting from 10 to 1:");

// for (let i = 10; i >= 1; i--) {
//     console.log(i);
// };


// Task 5

// Array Operations

// let arr = ["Ali","Ahmed","Sara", "Zain"];
// // Add Fatima to the end of the array
// arr.push("Fatima");
// // Remove the first element from the array
// arr.shift();
// // Add Usman to the beginning of the array
// arr.unshift("Usman");
// // remove the last element from the array
// arr.pop();

// console.log("Updated Array:", arr);


// Task 6 - Slice and Splice

// let arr = [10, 20, 30, 40, 50, 60];

// // Using slice to create a new array 

// let slicedArr = arr.slice(1, 4);


// // Using splice

// arr.splice(2, 2);

// // Print both arrays.
// console.log("Array after splice:", arr);
// console.log("Sliced Array:", slicedArr);    


// Task 7 - objects

// Creating a student object

// let student = {
//     name: "Ali",
//     age: 20,
//     city: "Karachi",
//     course: "Computer Science"
// };

// console.log("Name:", student.name);
// console.log("City:", student.city);


// Task 8 - Array of Objects 

let students = [
    {name : "Ali", marks : 80},
    {name : "Ahmed", marks : 65},
    {name : "Sara", marks : 92},
    {name : "Zain", marks : 50}
];

let studentNames = students.map(student => student.name);
console.log("Student Names:", studentNames);

students.forEach(student => {
    console.log(`${student.name} scored ${student.marks} marks.`);
});

function findTopper(students) {
    let topper = students[0];

    for (let i = 1; i < students.length; i++) {
        if (students[i].marks > topper.marks) {
            topper = students[i];
        }
    }

    console.log("Topper:", topper.name);
    console.log("Marks:", topper.marks);
}

findTopper(students);
