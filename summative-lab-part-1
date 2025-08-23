// Create functions for addition, subtraction, multiplication, and division *//

function addNumbers(a, b) {
    return a + b;
}

function subtractNumbers(a, b) {
    return a - b;
}

function multiplyNumbers(a, b) {
    return a * b;
}

function divideNumbers(a, b) {
    if (b === 0) {
        throw new Error("Number cannot be divided by zero");
    }
    return a / b;
}

// Create history log for all calculations *//

const history = [];

// Log each calculation as an object within the array history *//
 
const additionCalculation = {
    operands: [a, b],
    operator: +,
    result: addNumbers(a, b)
}

function logAdditionCalculation() {
    history.push(additionCalculation);
}

const subtractionCalculation = {
    operands: [a, b],
    operator: -,
    result: subtractNumbers(a, b)
}

function logSubtractionCalculation() {
    history.push(subtractionCalculation);
}


const multiplicationCalculation = {
    operands: [a, b],
    operator: *,
    result: multiplyNumbers(a, b)
}

function logMultiplicationCalculation() {
    history.push(multiplicationCalculation);
}

const divisionCalculation = {
    operands: [a, b],
    operator: /,
    result: divideNumbers(a, b)
}

function logDivisionCalculation() {
    history.push(divisionCalculation);
}

// Display calculation history *//

function displayCalculationHistory() 
