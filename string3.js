// Sample string
let text = "JavaScript Is Amazing";


// 1. slice()
// Extracts part of a string using positive or negative indexes
console.log("slice(0, 10):", text.slice(0, 10));
// Output: "JavaScript"
// Explanation: Extracts characters from index 0 to 9 (10 not included)

console.log("slice(-7):", text.slice(-7));
// Output: "Amazing"
// Explanation: Negative index counts from the end of the string


// 2. toLowerCase()
// Converts entire string to lowercase
console.log("toLowerCase():", text.toLowerCase());
// Output: "javascript is amazing"


// 3. toLocaleLowerCase()
// Converts string to lowercase using local language rules (useful in international apps)
console.log("toLocaleLowerCase():", text.toLocaleLowerCase());
// Output: "javascript is amazing"
// (Same output for English, may differ in languages like Turkish)


// 4. toUpperCase()
// Converts the string to uppercase
console.log("toUpperCase():", text.toUpperCase());
// Output: "JAVASCRIPT IS AMAZING"


// 5. toLocaleUpperCase()
// Converts the string to uppercase using local language rules
console.log("toLocaleUpperCase():", text.toLocaleUpperCase());
// Output: "JAVASCRIPT IS AMAZING"
// (May vary depending on locale configuration)
