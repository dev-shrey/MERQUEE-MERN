// JavaScript Arrays

// Array

// Array ek special object hai jo multiple values ko ek hi variable me
// store karta hai.


// Creating Array

// Method 1

let numbers = [10, 20, 30];

console.log(numbers);


// Method 2

let marks = new Array(90, 80, 70);

console.log(marks);



// Array Can Store Anything

let details = [
  101,
  "Shreyansh",
  true,
  null,
  undefined,
  {
    city: "Indore"
  },
  [10, 20, 30]
];

console.log(details);



// Accessing Elements

let fruits = [
  "Apple",
  "Mango",
  "Banana",
  "Kiwi",
  "Orange"
];

console.log(fruits[0]);

console.log(fruits[2]);

console.log(fruits[4]);



// Updating Elements

fruits[1] = "Papaya";

console.log(fruits);



// Adding Element Using Index

fruits[5] = "Guava";

console.log(fruits);



// Length

console.log(fruits.length);



// Last Element

console.log(fruits[fruits.length - 1]);



// Empty Array

let bikes = [];

console.log(bikes);



// push()

bikes.push("Hunter");

bikes.push("KTM");

bikes.push("Bullet");

console.log(bikes);



// pop()

bikes.pop();

console.log(bikes);



// unshift()

bikes.unshift("Harley");

console.log(bikes);



// shift()

bikes.shift();

console.log(bikes);



// Loop Using for

for (let i = 0; i < bikes.length; i++) {
  console.log(bikes[i]);
}



// Loop Using for...of

for (let bike of bikes) {
  console.log(bike);
}



// Loop Using for...in

for (let index in bikes) {
  console.log(index, bikes[index]);
}



// forEach()

bikes.forEach(function (bike, index) {
  console.log(index, bike);
});



// Searching Methods

let laptops = [
  "HP",
  "Dell",
  "Asus",
  "Lenovo",
  "HP"
];

console.log(laptops.includes("Dell"));

console.log(laptops.includes("Apple"));



console.log(laptops.indexOf("HP"));

console.log(laptops.lastIndexOf("HP"));



// find()

let nums = [5, 10, 15, 20, 25];

let answer = nums.find(function (num) {
  return num > 15;
});

console.log(answer);


// slice()

// Original array change nahi hota.
// Ye ek new array return karta hai.

// Syntax

// array.slice(start, end)

// Start -> Inclusive
// End -> Exclusive

let numbers = [10, 20, 30, 40, 50];

console.log(numbers.slice(1, 4));

console.log(numbers.slice(2));

console.log(numbers.slice(0, 3));

console.log(numbers.slice(-3));

console.log(numbers);

// Output
// [20,30,40]
// [30,40,50]
// [10,20,30]
// [30,40,50]



// splice()

// Original array modify hota hai.

// Syntax

// array.splice(start, deleteCount, item1, item2...)

let nums = [10, 20, 30, 40, 50];



// Delete

nums.splice(1, 2);

console.log(nums);

// Output
// [10,40,50]



let arr1 = [10, 20, 30, 40];



// Insert

arr1.splice(2, 0, 100, 200);

console.log(arr1);

// Output
// [10,20,100,200,30,40]



let arr2 = [10, 20, 30, 40];



// Replace

arr2.splice(1, 2, 500, 600);

console.log(arr2);

// Output
// [10,500,600,40]



// Difference Between slice() and splice()

/*

slice()

Original array change nahi hota.

New array return karta hai.



splice()

Original array modify hota hai.

Insert

Delete

Replace

Sab kar sakta hai.

*/



// reverse()

let colors = [
  "Red",
  "Green",
  "Blue",
  "Black"
];

console.log(colors);

colors.reverse();

console.log(colors);



// sort()

// Default Sorting

let names = [
  "Rahul",
  "Aman",
  "Shreyansh",
  "Rohit"
];

names.sort();

console.log(names);



// Number Sorting

let marks = [70, 10, 80, 25, 100, 5];



// Ascending

marks.sort(function (a, b) {
  return a - b;
});

console.log(marks);



// Descending

marks.sort(function (a, b) {
  return b - a;
});

console.log(marks);



// concat()

let frontend = [
  "HTML",
  "CSS",
  "JavaScript"
];

let backend = [
  "Node",
  "Express"
];

let database = [
  "MongoDB",
  "MySQL"
];

let fullStack = frontend.concat(backend);

console.log(fullStack);



let complete = frontend.concat(backend, database);

console.log(complete);



// map()

// Har element par operation karta hai.
// New array return karta hai.

let prices = [100, 200, 300, 400];

let gst = prices.map(function (price) {
  return price + 18;
});

console.log(gst);



// Another Example

let numbers1 = [1, 2, 3, 4, 5];

let square = numbers1.map(function (num) {
  return num * num;
});

console.log(square);



// filter()

// Condition true hone wale elements return karta hai.

let nums3 = [10, 15, 20, 25, 30, 35];

let even = nums3.filter(function (num) {
  return num % 2 == 0;
});

console.log(even);



// Odd Numbers

let odd = nums3.filter(function (num) {
  return num % 2 != 0;
});

console.log(odd);



// Real Example

let students = [
  {
    name: "Rahul",
    marks: 80
  },
  {
    name: "Aman",
    marks: 25
  },
  {
    name: "Rohit",
    marks: 60
  }
];

let passStudents = students.filter(function (student) {
  return student.marks >= 33;
});

console.log(passStudents);


// reduce()

// reduce() poore array ko ek single value me convert karta hai.

// Syntax

// array.reduce(callback, initialValue)

let prices = [500, 700, 1000, 800];

let totalPrice = prices.reduce(function (accumulator, currentValue) {
  return accumulator + currentValue;
}, 0);

console.log(totalPrice);



// Another Example

let numbers = [1, 2, 3, 4, 5];

let sum = numbers.reduce(function (accumulator, currentValue) {
  return accumulator + currentValue;
}, 0);

console.log(sum);



// Maximum Number

let nums = [15, 80, 25, 100, 60];

let maximum = nums.reduce(function (acc, curr) {
  if (curr > acc) {
    return curr;
  }
  return acc;
});

console.log(maximum);



// Array Destructuring

let bikes = [
  "Hunter",
  "KTM",
  "Bullet",
  "GT"
];

let [firstBike, secondBike, thirdBike] = bikes;

console.log(firstBike);

console.log(secondBike);

console.log(thirdBike);



// Skip Values

let colors = [
  "Red",
  "Green",
  "Blue",
  "Black"
];

let [firstColor, , thirdColor] = colors;

console.log(firstColor);

console.log(thirdColor);



// Rest Operator

let marks = [90, 80, 70, 60, 50];

let [first, second, ...remainingMarks] = marks;

console.log(first);

console.log(second);

console.log(remainingMarks);



// Swap Two Variables

let a = 10;
let b = 20;

console.log("Before Swap");

console.log(a);

console.log(b);

[a, b] = [b, a];

console.log("After Swap");

console.log(a);

console.log(b);



// Practice Example

let employees = [
  {
    name: "Rahul",
    salary: 30000
  },
  {
    name: "Aman",
    salary: 45000
  },
  {
    name: "Rohit",
    salary: 25000
  }
];



// map()

let employeeNames = employees.map(function (employee) {
  return employee.name;
});

console.log(employeeNames);



// filter()

let highSalary = employees.filter(function (employee) {
  return employee.salary >= 30000;
});

console.log(highSalary);



// reduce()

let totalSalary = employees.reduce(function (acc, employee) {
  return acc + employee.salary;
}, 0);

console.log(totalSalary);
