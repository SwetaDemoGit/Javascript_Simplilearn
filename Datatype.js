let age = 20;              // integer
let price = 99.99;         // decimal
let division = 10 / 0;     // Infinity
let notANumber = 0 / 0;    // NaN

console.log(typeof age);         // "number"
console.log(typeof price);       // "number"
console.log(division);           // Infinity
console.log(notANumber);         // NaN

let firstName = "John";
let lastName = 'Doe';
let greeting = `Hello, ${firstName}!`; // template literal with variable

console.log(firstName);        // John
console.log(typeof firstName); // "string"
console.log(greeting);         // Hello, John!

let isLoggedIn = true;
let isAdmin = false;

console.log(typeof isLoggedIn); // "boolean"

// Example with condition
let age1 = 18;
let canVote = age1 >= 18;       // true

console.log(canVote);          // true

//undefined

let x;
console.log(x);           // undefined
console.log(typeof x);    // "undefined"

let y = undefined;        // you can also set it manually, but usually not needed
console.log(y);           // undefined

//null
let user = null;            // user is currently empty / no value
console.log(user);          // null
console.log(typeof user);   // "object" (this is a known JS bug)


//object
let person = {
    name: "Alice",
    age: 25,
    isStudent: false
};

console.log(person.name);        // "Alice"
console.log(person["age"]);      // 25
console.log(typeof person);      // "object"


//array
let numbers = [10, 20, 30, 40];

console.log(numbers[0]);        // 10 (first element)
console.log(numbers.length);    // 4
console.log(typeof numbers);    // "object"
