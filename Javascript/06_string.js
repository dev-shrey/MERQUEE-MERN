// JavaScript Strings

// String

// String is a sequence of characters.
// It is used to store text data.


// Ways to Create String

let str1 = "Shreyansh";

let str2 = 'Sahu';

let str3 = `JavaScript`;

console.log(str1);
console.log(str2);
console.log(str3);



// String Object

let str4 = new String("MERN Stack");

console.log(str4);



// Template Literals

let name = "Shreyansh";
let age = 22;
let city = "Indore";

console.log(`My name is ${name}`);
console.log(`I am ${age} years old.`);
console.log(`I live in ${city}.`);



// Multiline String

let message = `
Welcome to JavaScript.

This is a multiline string.

Thank You.
`;

console.log(message);



// Escape Characters

let college = "Welcome to \"Parul University\"";

console.log(college);



// String Length

let username = "Shreyansh";

console.log(username.length);



// Access Characters

console.log(username[0]);

console.log(username[4]);



// charAt()

console.log(username.charAt(2));

console.log(username.charAt(8));



// indexOf()

console.log(username.indexOf("e"));

console.log(username.indexOf("z"));



// concat()

let firstName = "Shreyansh";

let lastName = "Sahu";

let fullName = firstName.concat(" ", lastName);

console.log(fullName);



// toUpperCase()

console.log(fullName.toUpperCase());



// toLowerCase()

console.log(fullName.toLowerCase());



// substring()

// Start Included
// End Excluded
// Negative index not allowed

console.log(fullName.substring(0, 5));

console.log(fullName.substring(6));



// slice()

// Start Included
// End Excluded
// Negative index allowed

console.log(fullName.slice(0, 5));

console.log(fullName.slice(-4));



// trim()

let password = "      admin123      ";

console.log(password);

console.log(password.trim());



// replace()

let url = "https://github.com/dev%20shreyansh";

console.log(url.replace("%20", "-"));



// includes()

console.log(url.includes("github"));

console.log(url.includes("google"));



// startsWith()

console.log(url.startsWith("https"));



// endsWith()

console.log(url.endsWith("shreyansh"));



// split()

let intro = "HTML,CSS,JavaScript,React";

let courses = intro.split(",");

console.log(courses);



// repeat()

let star = "*";

console.log(star.repeat(10));
