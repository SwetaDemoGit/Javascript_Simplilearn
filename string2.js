// Sample string
let text = "JavaScript is awesome and JavaScript is powerful!";


// 1. search()
// Finds the position of a match for a regular expression
console.log("search('awesome'):", text.search("awesome"));
// Output: 15
// Explanation: Returns the index where the search value first appears


// 2. match()
// Returns the matched substring(s). If a global flag (g) is used, returns an array.
console.log("match(/JavaScript/g):", text.match(/JavaScript/g));
// Output: ['JavaScript', 'JavaScript']
// Explanation: Finds all matching patterns and returns them


// 3. replace()
// Replaces the matched string with another string
let replacedText = text.replace("awesome", "amazing");
console.log("replace():", replacedText);
// Output: "JavaScript is amazing and JavaScript is powerful!"
// Explanation: Only replaces the first occurrence unless you use regex with /g


// 4. substr()
// Extracts part of the string using starting index and length
console.log("substr(0, 10):", text.substr(0, 10));
// Output: "JavaScript"
// Explanation: Starts at index 0 and extracts 10 characters


// 5. substring()
// Extracts characters between two given indices (end index not included)
console.log("substring(0, 10):", text.substring(0, 10));
// Output: "JavaScript"
// Explanation: Same as above but end index is exclusive
