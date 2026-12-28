const add = function (a, b) {
    return a + b;
};

const subtract = function (a, b) {
    return a - b;
};

const multiply = function (a, b) {
    return a * b;
};

const divide = function (a, b) {
    return a / b;
};

const operate = function (a, operator, b) {
    if (operator === "+") {
        return add(a, b);
    } else if (operator === "-") {
        return subtract(a, b);
    } else if (operator === "x") {
        return multiply(a, b);
    } else if (operator === ":") {
        return divide(a, b);
    }
}

const resetVariable = function () {
    firstNumber = "";
    secondNumber = "";
    operator = "";
}

const calculate = function () {
    console.log(`BEFORE OPERATE(): first (${firstNumber}) operator (${operator}) second(${secondNumber})`);
    if (operator === ":" && secondNumber === "0") {
        display.textContent = "ERROR";
        return result = "ERROR";
    }
    result = operate(+firstNumber, operator, +secondNumber);
    // if (result) {
    //     result = result.toFixed();
    // }
    if (isNaN(result)) result = "";
    console.log("result is " + result + " " + typeof (result));
    display.textContent = result;
}

const deleteDotDisplay = function () {
    let displayText = display.textContent.split("");
    displayText.splice(-1, 1);
    let updated_displayText = displayText.join("");
    display.textContent = updated_displayText;
}

const sectionCalculator = document.querySelector(".section-calculator");
const display = document.querySelector("#display-box");
let btnclick = document.querySelector("#buttons");

const regex = /[0-9.]/;

let firstNumber = "";
let secondNumber = "";
let operator = "";
let result = "";

btnclick.addEventListener('click', (event) => {
    let btnValue = event.target.innerText;
    console.log(btnValue + " clicked!");
    display.textContent += btnValue;

    //decide first or second Number
    if (operator === "" && regex.test(btnValue)) {
        if (btnValue === "." && firstNumber.includes(".")) {
            btnValue = "";
            deleteDotDisplay();
        };
        if (result !== "") {
            firstNumber = "";
            display.textContent = btnValue;
            result = "";
        }
        firstNumber += btnValue;

        console.log("firstnumber is " + firstNumber);
    } else if (operator !== "" && regex.test(btnValue)) {
        if (btnValue === "." && secondNumber.includes(".")) {
            btnValue = "";
            deleteDotDisplay();
        };
        secondNumber += btnValue;

        console.log("secondnumber is " + secondNumber);
    };

    //button click
    if (btnValue === "clear") {
        resetVariable();
        display.textContent = "";
    } else if (btnValue === "backspace") {
        //not yet functioning
    } else if (
        btnValue === "+" ||
        btnValue === "-" ||
        btnValue === "x" ||
        btnValue === ":") {

        if (operator !== "") {
            if (secondNumber !== "") {
                calculate();
                resetVariable();
                firstNumber = result;
                console.log(`2 AFTER OPERATE(): first (${firstNumber}) operator (${operator}) second(${secondNumber})`);
                display.textContent += btnValue;
            } else if (secondNumber === "") {
                //take textContent => split => delete => merge => display
                let displayText = display.textContent.split("");
                displayText.splice(-2, 1);
                let updated_displayText = displayText.join("");
                display.textContent = updated_displayText;
            }
        }

        operator = btnValue;
        console.log("operator is " + operator);
    } else if (btnValue === "=") {
        calculate();
        resetVariable();
        firstNumber = result;

        console.log(`AFTER OPERATE(): first (${firstNumber}) operator (${operator}) second(${secondNumber})`);
    }
});