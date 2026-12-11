
const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");
const buttons = document.querySelector(".buttons");

let current = "0";
let previous = "";
let operator = null;
let shouldReset = false;

function updateDisplay() {
  currentDisplay.textContent = current;
  previousDisplay.textContent =
    previous && operator
      ? `${previous} ${operator}`
      : "";
}

function calculate(a, b, op) {
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return b === 0 ? "Error" : a / b;
    case "%": return a % b;
    default: return b;
  }
}

function formatResult(value) {
  if (value === "Error") return value;
  return String(Number(value.toPrecision(10)));
}

function addNumber(number) {
  if (current === "Error" || shouldReset) {
    current = number;
    shouldReset = false;
  } else {
    current = current === "0" ? number : current + number;
  }
  updateDisplay();
}

function chooseOperator(op) {
  if (current === "Error") return;

  if (operator && !shouldReset) {
    const result = calculate(
      Number(previous),
      Number(current),
      operator
    );

    if (result === "Error") {
      current = "Error";
      previous = "";
      operator = null;
      updateDisplay();
      return;
    }

    current = formatResult(result);
  }

  previous = current;
  operator = op;
  shouldReset = true;
  updateDisplay();
}

function showResult() {
  if (!operator || !previous || current === "Error") return;

  const result = calculate(
    Number(previous),
    Number(current),
    operator
  );

  if (result === "Error") {
    current = "Error";
  } else {
    current = formatResult(result);
  }

  previous = "";
  operator = null;
  shouldReset = true;
  updateDisplay();
}

function clearCalculator() {
  current = "0";
  previous = "";
  operator = null;
  shouldReset = false;
  updateDisplay();
}

function deleteNumber() {
  if (current === "Error" || shouldReset) {
    current = "0";
    shouldReset = false;
  } else {
    current = current.length > 1
      ? current.slice(0, -1)
      : "0";
  }
  updateDisplay();
}

function addDecimal() {
  if (current === "Error" || shouldReset) {
    current = "0.";
    shouldReset = false;
  } else if (!current.includes(".")) {
    current += ".";
  }
  updateDisplay();
}

function changeSign() {
  if (current === "Error" || Number(current) === 0) return;

  current = String(-Number(current));
  updateDisplay();
}

buttons.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.number !== undefined) {
    addNumber(button.dataset.number);
    return;
  }

  const action = button.dataset.action;

  switch (action) {
    case "clear":
      clearCalculator();
      break;
    case "delete":
      deleteNumber();
      break;
    case "operator":
      chooseOperator(button.dataset.value);
      break;
    case "equals":
      showResult();
      break;
    case "decimal":
      addDecimal();
      break;
    case "sign":
      changeSign();
      break;
  }
});

document.addEventListener("keydown", (event) => {
  if (/^[0-9]$/.test(event.key)) {
    addNumber(event.key);
  } else if (["+", "-", "*", "/", "%"].includes(event.key)) {
    chooseOperator(event.key);
  } else if (event.key === "Enter" || event.key === "=") {
    showResult();
  } else if (event.key === "Backspace") {
    deleteNumber();
  } else if (event.key === "Escape") {
    clearCalculator();
  } else if (event.key === ".") {
    addDecimal();
  }
});

updateDisplay();
