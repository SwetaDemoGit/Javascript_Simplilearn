// Sample string
let text = "   Hello JavaScript World   ";
let numberValue = 123;


// 1. toString()
// Converts any value (number, object, etc.) into a string
console.log("numberValue.toString():", numberValue.toString());
// Output: "123"
// Explanation: Converts the number into a string format


// 2. valueOf()
// Returns the primitive (original) string value
console.log("text.valueOf():", text.valueOf());
// Output: "   Hello JavaScript World   " 
// Explanation: Returns the actual string as stored


// 3. split()
// Splits a string into an array based on a delimiter
console.log("split(' '):", text.split(" "));
// Output: ["", "", "", "Hello", "JavaScript", "World", "", "", ""]
// Explanation: Breaks text into words based on spaces

console.log("split(','):", "Apple,Banana,Mango".split(","));
// Output: ["Apple", "Banana", "Mango"]
// Explanation: Splits based on commas


// 4. trim()
// Removes whitespace from both left and right sides of the string
console.log("trim():", `"${text.trim()}"`);
// Output: "Hello JavaScript World"
// Explanation: Removes the extra spaces at both ends
