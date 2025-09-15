function add(a, b) {
    if (a > 0 && b > 0) {
        return a + b;
    } else {
        return "Error: Both numbers must be positive.";
    }
} 
function subtract(a, b) {
    if (a > b) {
        return a - b;
    } else {
        return "Error: The first number must be greater than the second.";
    }
}  
function multiply(a, b) {
    if (a !== 0 && b !== 0) {
        return a * b;
    } else {
        return "Error: Neither number can be zero.";
    } 
}
function divide(a, b) {
    if (b === 0) {
        return "Error: Division by zero";
    }else {
    return a / b;
    }
}
console.log(add(5, 3)); // 8
console.log(subtract(5, 3)); // 2
console.log(multiply(5, 3)); // 15
console.log(divide(5, 0)); // "Error: Division by zero"
console.log(divide(5, 2)); // 2.5