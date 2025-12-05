// Sample string
let text = "JavaScript Programming";

// 1. charAt()
console.log("charAt(4):", text.charAt(4));
// Output: 'S'
// Explanation: Returns the character at index 4 (index starts from 0)


// 2. charCodeAt()
console.log("charCodeAt(0):", text.charCodeAt(0));
// Output: Unicode value of 'J' (74)
// Explanation: Returns the Unicode value of the character at index 0


// 3. concat()
let text2 = " is fun!";
let combined = text.concat(text2);
console.log("concat():", combined);
// Output: "JavaScript Programming is fun!"
// Explanation: Combines two or more strings


// 4. indexOf()
console.log("indexOf('Program'):", text.indexOf("Program"));
// Output: 11
// Explanation: Finds the first occurrence of "Program" and returns its index


// 5. lastIndexOf()
console.log("lastIndexOf('a'):", text.lastIndexOf("a"));
// Output: 3
// Explanation: Searches from the end and returns last position of character 'a'
