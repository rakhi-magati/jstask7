// SECTION 1 – Date Object Tasks:

// TASK 1 – Custom Digital Clock
// Create a live digital clock using:
// - new Date()
// - getHours()
// - getMinutes()
// - getSeconds()
// - setInterval()
// Format:
// Current Time: 14 : 05 : 09
// (Add leading zero if value < 10)
// ans:
// function digitalClock() {
//     let now = new Date();

//     let hours = now.getHours();
//     let minutes = now.getMinutes();
//     let seconds = now.getSeconds();
//     if (hours < 10)
//         hours = "0" + hours;
//     if (minutes < 10)
//         minutes = "0" + minutes;
//     if (seconds < 10)
//         seconds = "0" + seconds;

//     console.log("Current Time:", hours, ":", minutes, ":", seconds);
// }
// setInterval(digitalClock, 1000);

// TASK 2 – Find Current Day Name
// Use getDay()
// Array:
// ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]
// Print:
// Today is Friday
// ans:
// let today = new Date();
// let dayNames = today.getDay();
// let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
// console.log("Today is", days[dayNames]);

// TASK 3 – Age Calculator (Basic)
// let birthYear = 2003
// Use getFullYear()
// Print:
// Your age is 23
// ans:
// let birthYear = 2003;
// let currentYear = new Date().getFullYear();
// let age = currentYear - birthYear;
// console.log("Your age is", age);

// TASK 4 – Create Specific Date
// Create:
// 15 August 2020
// 10:30:45 AM
// Using:
// - new Date()
// - setFullYear()
// - setMonth()
// - setDate()
// - setHours()
// - setMinutes()
// - setSeconds()
// Print using:
// toLocaleString()
// ans:
// let date = new Date();

// date.setFullYear(2020);
// date.setMonth(7);     
// date.setDate(15);
// date.setHours(10);
// date.setMinutes(30);
// date.setSeconds(45);

// console.log(date.toLocaleString());

// SECTION 2 – setTimeout & setInterval :

// TASK 5 – Delayed Message
// Use setTimeout()
// After 3 seconds print:
// Welcome Naveen ■
// asn:

// setTimeout(function () {
//     console.log("Welcome Naveen ■");
// }, 3000);

// TASK 6 – Stop Interval After 5 Seconds
// Output:
// 1
// 2
// 3
// 4
// 5
// Stopped
// Use:
// - setInterval()
// - clearInterval()
// ans:

// let count = 1;

// let intervalId = setInterval(function () {
//     console.log(count);
//     count++;

//     if (count > 5) {
//         console.log("Stopped");

//         clearInterval(intervalId);
//     }
// }, 1000);

// SECTION 3 – Promise Practice :

// TASK 7 – Simple Promise
// If number > 10 → resolve("Valid number")
// Else → reject("Invalid number")
// Handle using:
// .then()
// .catch()
// .finally()
// ans:
// let number = Number(prompt("Enter a number"))
// let checkNumber = new Promise(function (resolve, reject) {

//     if (number > 10) {
//         resolve("Valid number");
//     } else {
//         reject("Invalid number");
//     }

// });

// checkNumber
//     .then(function (result) {
//         console.log(result);
//     })
//     .catch(function (error) {
//         console.log(error);
//     })
//     .finally(function () {
//         console.log("Promise completed");
//     });

// SECTION 4 – Fetch API Task :

// TASK 8 – Fetch Product Prices
// API:
// https://fakestoreapi.com/products
// Print only:
// Product: <title>
// Price: <price></price>
// ans:
// fetch("https://fakestoreapi.com/products")
//     .then((response) => {
//         return response.json();
//     })
//     .then((product) => {
//         product.forEach((products) => {
//             console.log(`Product:${products.title}`);
//             console.log(`price:${products.price}`);

//         })
//     })
//     .catch((error) => {
//         console.log(error);

//     })


// SECTION 5 – Execution Order Task :
// function one(){
//  console.log("one");
// }
// function two(){
//  console.log("two");
// }
// function three(){
//  console.log("three");
// }
// one()
// setTimeout(two,0)
// three()
// Predict Output and Explain Why
// ans:
// function one(){
//  console.log("one");
// }

// function two(){
//  console.log("two");
// }

// function three(){
//  console.log("three");
// }

// one()
// setTimeout(two,0)
// three()

// Explain Why.
// JS has two types of code execution:
//synchronous code - excutes immediately in order(one,three)
// asynchronous code -excutes after sysnchronous code completes(two)
//settmeout is asynchronous eve withe 0 ms delay 
// It always runs after current synchronous code finishes






