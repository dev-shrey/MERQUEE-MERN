// JavaScript Functions

// Function

// Function code ka ek reusable block hota hai.
// Ek baar function banao aur jitni baar chahe use karo.



// Why Function?

// Without Function

console.log("Welcome Shreyansh");
console.log("Welcome Rahul");
console.log("Welcome Aman");


// Function Declaration

function greet() {
  console.log("Welcome Student");
}

greet();
greet();
greet();



// Function with Parameters

function welcome(name) {
  console.log("Welcome", name);
}

welcome("Shreyansh");
welcome("Rahul");
welcome("Aman");



// Function with Multiple Parameters

function add(a, b) {
  console.log("Sum:", a + b);
}

add(10, 20);
add(100, 200);



// Function with Return

function multiply(a, b) {
  return a * b;
}

let result = multiply(5, 4);

console.log(result);



// Return Stops Execution

function demo() {
  console.log("Line 1");

  return "Finished";

  console.log("Line 2");
}

console.log(demo());



// Function Declaration

function hello() {
  console.log("Hello Everyone");
}

hello();



// Function Expression

let sayHello = function () {
  console.log("Hello from Function Expression");
};

sayHello();



// Anonymous Function

// Function jiska koi naam nahi hota.

let display = function () {
  console.log("I am Anonymous Function");
};

display();



// Immediately Invoked Function Expression (IIFE)

// Function bante hi execute ho jata hai.

(function () {
  console.log("Normal IIFE");
})();



// IIFE with Parameters

(function (name) {
  console.log("Hello", name);
})("Shreyansh");



// Arrow Function

let greetStudent = () => {
  console.log("Welcome Student");
};

greetStudent();



// Arrow Function with Parameters

let square = (num) => {
  return num * num;
};

console.log(square(5));



// Short Arrow Function

let cube = num => num * num * num;

console.log(cube(3));



// Higher Order Function

// Jo function kisi function ko parameter me leta hai
// ya function return karta hai usse Higher Order Function kehte hain.

function calculate(a, b, operation) {
  operation(a, b);
}

function sum(x, y) {
  console.log(x + y);
}

calculate(10, 20, sum);



// Callback Function

// Jo function dusre function me as a argument pass hota hai
// use Callback Function kehte hain.

function process(callback) {
  console.log("Processing...");

  callback();
}

function completed() {
  console.log("Task Completed");
}

process(completed);



// Callback with Anonymous Function

process(function () {
  console.log("Anonymous Callback");
});



// Callback with Arrow Function

process(() => {
  console.log("Arrow Callback");
});



// Function Returning Function

function outer() {
  return function () {
    console.log("Inner Function");
  };
}

let inner = outer();

inner();



// Default Parameters

function login(username = "Guest") {
  console.log("Welcome", username);
}

login();

login("Shreyansh");
