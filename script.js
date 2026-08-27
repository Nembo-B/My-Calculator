let currentNumber = "0";
let previousNumber = "";
let operator = null;
let shouldResetDisplay = false;

const currentDisplay =
    document.getElementById("currentDisplay");

const previousDisplay =
    document.getElementById("previousDisplay");


function updateDisplay() {

    currentDisplay.textContent = currentNumber;

    if (previousNumber && operator) {
        previousDisplay.textContent =
            `${previousNumber} ${getOperatorSymbol(operator)}`;
    } else {
        previousDisplay.textContent = "";
    }
}


function addNumber(number) {

    if (currentNumber === "Error") {
        currentNumber = "0";
    }

    if (shouldResetDisplay) {
        currentNumber = number;
        shouldResetDisplay = false;
    }

    else if (currentNumber === "0") {
        currentNumber = number;
    }

    else {
        currentNumber += number;
    }

    updateDisplay();
}


function addDecimal() {

    if (shouldResetDisplay) {
        currentNumber = "0.";
        shouldResetDisplay = false;
        updateDisplay();
        return;
    }

    if (!currentNumber.includes(".")) {
        currentNumber += ".";
    }

    updateDisplay();
}


function chooseOperator(selectedOperator) {

    if (currentNumber === "Error") {
        return;
    }

    if (operator && !shouldResetDisplay) {
        calculate();
    }

    previousNumber = currentNumber;
    operator = selectedOperator;

    shouldResetDisplay = true;

    updateDisplay();
}


function calculate() {

    if (!operator || previousNumber === "") {
        return;
    }

    const firstNumber = parseFloat(previousNumber);
    const secondNumber = parseFloat(currentNumber);

    let result;


    switch (operator) {

        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":

            if (secondNumber === 0) {
                currentNumber = "Error";
                previousNumber = "";
                operator = null;

                updateDisplay();

                return;
            }

            result = firstNumber / secondNumber;
            break;

        default:
            return;
    }


    result =
        Math.round((result + Number.EPSILON) * 100000000) /
        100000000;


    currentNumber = result.toString();

    previousNumber = "";

    operator = null;

    shouldResetDisplay = true;

    updateDisplay();
}


function clearCalculator() {

    currentNumber = "0";

    previousNumber = "";

    operator = null;

    shouldResetDisplay = false;

    updateDisplay();
}


function deleteNumber() {

    if (
        currentNumber === "Error" ||
        currentNumber.length <= 1
    ) {
        currentNumber = "0";
    }

    else {
        currentNumber =
            currentNumber.slice(0, -1);
    }

    updateDisplay();
}


function percentage() {

    if (currentNumber === "Error") {
        return;
    }

    const number =
        parseFloat(currentNumber);

    currentNumber =
        (number / 100).toString();

    updateDisplay();
}


function getOperatorSymbol(operator) {

    switch (operator) {

        case "+":
            return "+";

        case "-":
            return "−";

        case "*":
            return "×";

        case "/":
            return "÷";

        default:
            return "";
    }
}


/* Keyboard support */

document.addEventListener("keydown", function(event) {

    const key = event.key;


    if (
        key >= "0" &&
        key <= "9"
    ) {
        addNumber(key);
    }


    else if (key === ".") {
        addDecimal();
    }


    else if (
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/"
    ) {
        chooseOperator(key);
    }


    else if (
        key === "Enter" ||
        key === "="
    ) {
        event.preventDefault();
        calculate();
    }


    else if (key === "Backspace") {
        deleteNumber();
    }


    else if (key === "Escape") {
        clearCalculator();
    }


    else if (key === "%") {
        percentage();
    }

});