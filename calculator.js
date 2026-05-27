let display = document.getElementById('display');
let currentValue = '';

function appendNumber(num) {
    // Prevent multiple decimal points
    if (num === '.' && currentValue.includes('.')) {
        return;
    }
    currentValue += num;
    updateDisplay();
}

function appendOperator(op) {
    // Don't add operator if display is empty
    if (currentValue === '') {
        return;
    }
    
    // Replace operator if the last character is already an operator
    const lastChar = currentValue[currentValue.length - 1];
    if (['+', '-', '*', '/'].includes(lastChar)) {
        currentValue = currentValue.slice(0, -1) + op;
    } else {
        currentValue += op;
    }
    updateDisplay();
}

function clearDisplay() {
    currentValue = '';
    updateDisplay();
}

function deleteLast() {
    currentValue = currentValue.toString().slice(0, -1);
    updateDisplay();
}

function calculate() {
    if (currentValue === '') {
        return;
    }
    
    try {
        // Use Function constructor for safe evaluation
        const result = Function('"use strict"; return (' + currentValue + ')')();
        currentValue = result.toString();
        updateDisplay();
    } catch (error) {
        display.value = 'Error';
        currentValue = '';
    }
}

function updateDisplay() {
    display.value = currentValue || '0';
}

// Initialize display
updateDisplay();

// Keyboard support
document.addEventListener('keydown', (event) => {
    const key = event.key;
    
    if (key >= '0' && key <= '9') {
        appendNumber(key);
    } else if (key === '.') {
        appendNumber('.');
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        event.preventDefault();
        appendOperator(key);
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Backspace') {
        event.preventDefault();
        deleteLast();
    } else if (key === 'Escape') {
        clearDisplay();
    }
});
