let display = "0";
let operand1 = null;
let operand2 = null;
let operator = null;
let history = [];
function appendDigit(digit) {
  if (display === "0" && digit === 0) return;
  if (display === "0") {
    display = String(digit);
  } else {
    display += String(digit);
  }
  updateDisplay();
}
function appendDecimal() {
  if (!display.includes(".")) {
    display += ".";
    updateDisplay();
  }
}
function selectOperator(op) {
  if (operand1 === null) {
    operand1 = Number(display);
  } else {
    calculate();
  }
  operator = op;
  display = "";
}
function calculate() {
  if (operand1 === null || operator === null) return;
  operand2 = Number(display);
  if (operator === "÷" && operand2 === 0) {
    alert("Cannot divide by zero!");
    clearAll();
    return;
  }
  let result;
  switch (operator) {
    case "+":
      result = operand1 + operand2;
      break;
    case "-":
      result = operand1 - operand2;
      break;
    case "×":
      result = operand1 * operand2;

      break;
    case "÷":
      result = operand1 / operand2;
      break;
  }
  history.push(`${operand1} ${operator} ${operand2} = ${result}`);
  display = String(result);
  operand1 = null;
  operator = null;
  operand2 = null;
  updateDisplay();
  updateHistoryDisplay();
}
function clearAll() {
  display = "0";
  operand1 = null;
  operand2 = null;
  operator = null;
  updateDisplay();
}
function updateDisplay() {
  document.getElementById("display").textContent = display;
}
function updateHistoryDisplay() {
  const historyList = document.getElementById("history-list");
  historyList.innerHTML = history
    .reverse()
    .map((item) => `<p>${item}</p>`)
    .join("");
}
// Event Listeners
document
  .getElementById("btn-0")
  .addEventListener("click", () => appendDigit(0));
document
  .getElementById("btn-1")
  .addEventListener("click", () => appendDigit(1));
document
  .getElementById("btn-2")
  .addEventListener("click", () => appendDigit(2));
document
  .getElementById("btn-3")
  .addEventListener("click", () => appendDigit(3));
document
  .getElementById("btn-4")
  .addEventListener("click", () => appendDigit(4));
document
  .getElementById("btn-5")
  .addEventListener("click", () => appendDigit(5));
document
  .getElementById("btn-6")
  .addEventListener("click", () => appendDigit(6));
document
  .getElementById("btn-7")
  .addEventListener("click", () => appendDigit(7));
document
  .getElementById("btn-8")
  .addEventListener("click", () => appendDigit(8));
document
  .getElementById("btn-9")
  .addEventListener("click", () => appendDigit(9));
// ... (ต่อกับ 2-9)
document
  .getElementById("btn-add")
  .addEventListener("click", () => selectOperator("+"));
document
  .getElementById("btn-subtract")
  .addEventListener("click", () => selectOperator("-"));
document
  .getElementById("btn-multiply")
  .addEventListener("click", () => selectOperator("×"));
document
  .getElementById("btn-divide")
  .addEventListener("click", () => selectOperator("÷"));

document.getElementById("btn-decimal").addEventListener("click", appendDecimal);
document.getElementById("btn-equals").addEventListener("click", calculate);
document.getElementById("btn-clear").addEventListener("click", clearAll);
