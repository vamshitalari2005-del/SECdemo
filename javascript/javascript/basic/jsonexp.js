//json

console.log("===hour 1: JSON Basics ===");

let student = {
    name: "John",
    age: 20,
    marks: [85, 90, 92],
};

// convert object to JSON string
let jsonString = JSON.stringify(student);
console.log("JSON String:", jsonString);

// parse JSON string back to object
let parsedObject = JSON.parse(jsonString);
console.log("Parsed Object:", parsedObject);