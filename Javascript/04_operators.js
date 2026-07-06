// JavaScript Operators

// Operator

// Operator ek special symbol hota hai jo values ya variables
// ke upar operation perform karta hai.


// Types of Operators

// 1. Arithmetic Operators
// 2. Assignment Operators
// 3. Comparison Operators
// 4. Logical Operators
// 5. Unary Operators
// 6. Ternary Operator
// 7. Bitwise Operators



// Arithmetic Operators

let a = 20;
let b = 10;

console.log("Addition:", a + b);

console.log("Subtraction:", a - b);

console.log("Multiplication:", a * b);

console.log("Division:", a / b);

console.log("Modulus:", a % b);

console.log("Power:", a ** b);



// Modulus Operator

// Remainder return karta hai.

console.log(10 % 3);

console.log(15 % 4);

console.log(20 % 5);



// Assignment Operators

let marks = 100;

console.log(marks);

marks += 20;

console.log(marks);

marks -= 10;

console.log(marks);

marks *= 2;

console.log(marks);

marks /= 5;

console.log(marks);

marks %= 6;

console.log(marks);



// Comparison Operators

let x = 20;
let y = 10;

console.log(x > y);

console.log(x < y);

console.log(x >= y);

console.log(x <= y);

console.log(x == y);

console.log(x != y);



// Double Equal

// Sirf value compare karta hai.

console.log(10 == "10");

console.log(true == 1);



// Triple Equal

// Value aur datatype dono compare karta hai.

console.log(10 === "10");

console.log(10 === 10);

console.log(true === 1);



// Logical Operators

// AND (&&)

// Sab condition true honi chahiye.

console.log(true && true);

console.log(true && false);

console.log(false && true);

console.log(false && false);



// OR (||)

// Ek bhi condition true hui to true.

console.log(true || false);

console.log(false || true);

console.log(false || false);



// NOT (!)

console.log(!true);

console.log(!false);



// Real Example

let age = 22;
let hasLicense = true;

console.log(age >= 18 && hasLicense);



// Unary Operators

// Increment

let num = 10;

num++;

console.log(num);



// Decrement

num--;

console.log(num);



// Pre Increment

let a1 = 5;

console.log(++a1);



// Post Increment

let a2 = 5;

console.log(a2++);

console.log(a2);



// Pre Decrement

let b1 = 5;

console.log(--b1);



// Post Decrement

let b2 = 5;

console.log(b2--);

console.log(b2);



// Unary Plus

let value1 = "100";

console.log(+value1);

console.log(typeof +value1);



// Unary Minus

let value2 = "50";

console.log(-value2);



// Ternary Operator

// condition ? true : false

let marks1 = 75;

let result = marks1 >= 33 ? "Pass" : "Fail";

console.log(result);



// Another Example

let age1 = 15;

let ans = age1 >= 18 ? "Eligible" : "Not Eligible";

console.log(ans);



// Bitwise Operators

// Bitwise operators binary bits par work karte hain.

let p = 5;
let q = 3;

// AND

console.log(p & q);



// OR

console.log(p | q);



// XOR

console.log(p ^ q);



// NOT

console.log(~p);



// Left Shift

console.log(p << 1);



// Right Shift

console.log(p >> 1);



// Interview Questions

console.log(10 + "20");

console.log(10 - "5");

console.log(10 * "5");

console.log(10 / "2");

console.log(10 % 4);

console.log(10 == "10");

console.log(10 === "10");

console.log(true && false);

console.log(true || false);

console.log(!true);

/*

Arithmetic Operators

+
-
*
/
%
**


Assignment Operators

=
+=
-=
*=
/=
%=


Comparison Operators

>
<
>=
<=
==
!=
===
!==


Logical Operators

&&
||
!


Unary Operators

++
--
+
-


Ternary Operator

condition ? true : false


Bitwise Operators

&
|
^
~
<<
>>

*/