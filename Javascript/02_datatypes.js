// JavaScript me data ko mainly 2 categories me divide kiya jata hai.

// 1. Primitive Data Types
// 2. Non Primitive (Reference) Data Types


// typeof kisi bhi value ka data type batata hai.

console.log(typeof 10);              // number
console.log(typeof "Hello");         // string
console.log(typeof true);            // boolean

// Primitive values immutable hoti hain.
// Inki copy alag memory me banti hai.

// Number

let age = 22;
let marks = 95.5;

console.log(age);
console.log(marks);

console.log(typeof age);
console.log(typeof marks);

// String

let firstName = "Shreyansh";
let lastName = 'Sahu';

console.log(firstName);
console.log(lastName);

console.log(typeof firstName);

// Boolean

let isStudent = true;
let isLoggedIn = false;

console.log(isStudent);
console.log(isLoggedIn);

console.log(typeof isStudent);


// Undefined


let city;

console.log(city);
console.log(typeof city);

// Null

let salary = null;

console.log(salary);

console.log(typeof salary);
// object (JavaScript Bug)

// BigInt

let bigNumber = 123456789123456789123456789123456789n;

console.log(bigNumber);

console.log(typeof bigNumber);

// Symbol

let id1 = Symbol("id");
let id2 = Symbol("id");

console.log(id1);
console.log(id2);

console.log(id1 == id2);
console.log(id1 === id2);

console.log(typeof id1);


// Primitive Copy


let a = 10;
let b = a;

b = 50;

console.log(a);
console.log(b);

// Primitive me original value change nahi hoti.


// Non Primitive Data Types

// Reference ke through work karte hain.
// Mutable hote hain.

// Object

let student = {
    name: "Shreyansh",
    age: 22,
    city: "Indore"
};

console.log(student);

console.log(typeof student);



// Access

console.log(student.name);
console.log(student.city);



// Update

student.city = "Bhopal";

console.log(student);


// Array

let fruits = ["Apple", "Mango", "Banana"];

console.log(fruits);

console.log(typeof fruits);

console.log(fruits[1]);

// Function

function greet() {
    console.log("Welcome");
}

greet();

console.log(typeof greet);


// Reference Copy

let obj1 = {
    name: "Rahul"
};

let obj2 = obj1;

obj2.name = "Rohit";

console.log(obj1);
console.log(obj2);

// Dono object change ho jayenge.
// Kyuki dono same memory ko point kar rahe hain.



// Primitive vs Reference

let x = 100;
let y = x;

y = 500;

console.log(x);
console.log(y);



let car1 = {
    brand: "BMW"
};

let car2 = car1;

car2.brand = "Audi";

console.log(car1);
console.log(car2);


// Equality Operators


console.log(10 == "10");
console.log(10 === "10");

console.log(true == 1);
console.log(true === 1);

console.log(null == undefined);
console.log(null === undefined);


// Truthy Values

console.log(Boolean(1));
console.log(Boolean(-5));
console.log(Boolean("Hello"));
console.log(Boolean([]));
console.log(Boolean({}));

// Falsy Values

console.log(Boolean(0));
console.log(Boolean(""));
console.log(Boolean(null));
console.log(Boolean(undefined));
console.log(Boolean(NaN));
console.log(Boolean(false));


// NaN (Not a Number)

console.log("Hello" / 5);

console.log(typeof NaN);

console.log(Number("abc"));



// Infinity

console.log(10 / 0);

console.log(-10 / 0);

console.log(typeof Infinity);


// Checking Array


let nums = [10, 20, 30];

console.log(typeof nums);

console.log(Array.isArray(nums));

console.log(Array.isArray(student));


// Symbol Example


let user = {
    name: "Shreyansh"
};

let uniqueId = Symbol("id");

user[uniqueId] = 101;

console.log(user);

console.log(user[uniqueId]);



// BigInt Example


let bankBalance = 999999999999999999999999999999999999n;

console.log(bankBalance);

