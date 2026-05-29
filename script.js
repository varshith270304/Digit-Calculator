const display = document.getElementById('display');

// Append numbers or operators
function appendValue(val) {
    // Prevent starting with an operator
    if (display.value === "" && isNaN(val) && val !== ".") return;
    display.value += val;
}

// Clear display
function clearDisplay() {
    display.value = "";
}

// Delete last character
function backspace() {
    display.value = display.value.toString().slice(0, -1);
}

// Calculate logic
function calculate() {
    try {
        // eval() takes the string and calculates it
        if (display.value === "") return;
        
        let result = eval(display.value);

        // Professional touch: handle decimals
        if (!Number.isInteger(result)) {
            result = result.toFixed(2);
        }

        display.value = result;
    } catch (err) {
        alert("Invalid Calculation");
        clearDisplay();
    }
}