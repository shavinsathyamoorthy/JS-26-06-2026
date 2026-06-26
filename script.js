// Task 1

let name = prompt("Enter your name:");
let age = prompt("Enter your age:");

console.log("My name is " + name);
console.log("I am " + age + " years old");


// Task 2

let hasDegree = confirm("Did you complete degree?");

if (hasDegree) {
    console.log("Degree Completed");
} else {
    console.log("Degree Not Completed");
}


// Task 3

let mobilePrice = 15000;
let discount = 2000;
let finalPrice = mobilePrice - discount;

console.log("Final Price : " + finalPrice);


// Task 4

let userAge = prompt("Enter your age:");

if (userAge >= 18) {
    console.log("Eligible for Vote");
} else {
    console.log("Not Eligible");
}


// Task 5

let cart = ["Rice", "Milk", "Sugar", "Tea Powder"];

console.log("First Product: " + cart[0]);
console.log("Last Product: " + cart[cart.length - 1]);
console.log("Total Products: " + cart.length);


// Task 6

let student = {
    name: "Naveen",
    age: 18,
    course: "MERN"
};

console.log("Student Name: " + student.name);
console.log("Student Course: " + student.course);


// Task 7

let salary = 25000;
let bonus = 5000;
let totalSalary = salary + bonus;

console.log("Total Salary : " + totalSalary);


// Task 8

let username = "admin";
let password = "1234";

let enteredUser = prompt("Enter username:");
let enteredPass = prompt("Enter password:");

if (enteredUser === username && enteredPass === password) {
    console.log("Login Successful");
} else {
    console.log("Invalid Credentials");
}


// Task 9

let foodPrice = 350;
let deliveryCharge = 50;

let totalBill = foodPrice + deliveryCharge;
let gst = totalBill * 0.05; // 5% GST
let grandTotal = totalBill + gst;

console.log("Total Bill: " + totalBill);
console.log("GST 5%: " + gst);
console.log("Grand Total: " + grandTotal);


// Task 10

let product = {
   name: "Laptop",
   price: 50000,
   brand: "ASUS",
   stock: true
};

console.log("Product Name: " + product.name);
console.log("Brand: " + product.brand);
console.log("Price: " + product.price);
console.log("Stock Available: " + (product.stock ? "Yes" : "No"));


// Task 11

let isPresent = confirm("Present?");

if (isPresent) {
    console.log("Attendance Marked");
} else {
    console.log("Absent");
}


// Task 12

let currentBalance = Number(prompt("Enter Current Balance:"));
let withdrawAmount = Number(prompt("Enter Withdraw Amount:"));

if (withdrawAmount <= currentBalance) {
    let remainingBalance = currentBalance - withdrawAmount;
    console.log("Transaction Successful");
    console.log("Remaining Balance : " + remainingBalance);
} else {
    console.log("Insufficient Balance");
}


// Task 13

let employee = {
    name: "Naveen",
    age: 24,
    department: "Development",
    salary: 35000
};


console.log("Employee Name: " + employee.name);
console.log("Employee Age: " + employee.age);
console.log("Department: " + employee.department);

let annualSalary = employee.salary * 12;
console.log("Annual Salary: " + annualSalary);


if (employee.salary > 30000) {
    console.log("Senior Employee");
} else {
    console.log("Junior Employee");
}