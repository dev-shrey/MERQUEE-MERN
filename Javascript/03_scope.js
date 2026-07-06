// JavaScript Scope

// Scope means:
// Kisi variable ko code ke kis part se access kar sakte hain.

// Types of Scope
// 1. Global Scope
// 2. Function Scope
// 3. Block Scope
// 4. Lexical Scope
// 5. Scope Chain



// Global Scope

// Global variable ko program ke almost har jagah access kar sakte hain.

let college = "Medicaps University";

function student() {
  console.log(college);
}

student();

console.log(college);



// Function Scope

// Function ke andar banaya hua variable sirf usi function ke andar
// access ho sakta hai.

function greet() {
  let message = "Welcome";

  console.log(message);
}

greet();

// console.log(message); // Error



// Block Scope

// {} ke andar banaya hua variable sirf us block ke andar
// access ho sakta hai.

// let aur const block scope follow karte hain.

{
  let a = 10;
  const b = 20;

  console.log(a);
  console.log(b);
}

// console.log(a); // Error
// console.log(b); // Error



// var Block Scope Follow Nahi Karta

{
  var city = "Indore";
}

console.log(city);



// Difference Between var and let

var x = 100;

{
  var x = 200;
}

console.log(x); // 200



let y = 100;

{
  let y = 200;
}

console.log(y); // 100



// Global Variable Example

let username = "Shreyansh";

function login() {
  console.log(username);
}

login();



// Function Scope Example

function demo() {
  let age = 22;

  console.log(age);
}

demo();

// console.log(age); // Error
