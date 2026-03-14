let currentDisplay = "0";

function updateDisplay() {
    const displayElement = document.getElementById("display");
    displayElement.innerText = currentDisplay;
}

function appendNumber(number) {
    if (currentDisplay === "0" && number !== ".") {
        currentDisplay = number;
    } else {
        currentDisplay += number;
    }
    updateDisplay();
}

function appendOperator(operator) {
    const lastChar = currentDisplay.slice(-1);
    // Prevent double operators
    if (["+", "-", "*", "/"].includes(lastChar)) {
        currentDisplay = currentDisplay.slice(0, -1) + operator;
    } else {
        currentDisplay += operator;
    }
    updateDisplay();
}

function clearDisplay() {
    currentDisplay = "0";
    updateDisplay();
}

function calculate() {
    try {
        // Evaluate the string expression
        let result = eval(currentDisplay.replace('×', '*').replace('÷', '/'));
        currentDisplay = result.toString();
    } catch (error) {
        currentDisplay = "Error";
    }
    updateDisplay();
}