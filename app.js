const result = document.getElementById("result");
const expression = document.getElementById("expression");
const nums = document.querySelectorAll(".num");
let currentInput = "";
for (const num of nums) {
  num.addEventListener("click", function () {
    currentInput = currentInput + num.textContent;
    result.textContent = currentInput;
  });
}
let firstNum = "";
let operator = "";
let resultOnDisplay = "";

const btnAdd = document.getElementById("btn-add");
btnAdd.addEventListener("click", function () {
  firstNum = currentInput;
  operator = "+";
  currentInput = "";
});
const btnSubtract = document.getElementById("btn-subtract");
btnSubtract.addEventListener("click", function () {
  firstNum = currentInput;
  operator = "-";
  currentInput = "";
});
const btnMultiply = document.getElementById("btn-multiply");
btnMultiply.addEventListener("click", function () {
  firstNum = currentInput;
  operator = "*";
  currentInput = "";
});
const btnDivide = document.getElementById("btn-divide");
btnDivide.addEventListener("click", function () {
  firstNum = currentInput;
  operator = "÷";
  currentInput = "";
});
const btnPercent = document.getElementById("btn-percent");
btnPercent.addEventListener("click", function () {
  result.textContent="mat kar lala"
});
const btnSign = document.getElementById("btn-sign");
btnSign.addEventListener("click", function () {
  result.textContent="mat kar lala"
});
const btnEquals = document.getElementById("btn-equals");
btnEquals.addEventListener("click", function () {
  let num1 = Number(firstNum);
  let num2 = Number(currentInput);
  if (firstNum === "" || currentInput === "") {
    return;
  } else if (operator === "+") {
    resultOnDisplay = num1 + num2;
  } else if (operator === "-") {
    resultOnDisplay = num1 - num2;
  } else if (operator === "*") {
    resultOnDisplay = num1 * num2;
  } else if (operator === "÷") {
    if (currentInput == 0) {
      result.textContent = "error";
      return;
    }
    resultOnDisplay = num1 / num2;
  }
  result.textContent = resultOnDisplay;
  expression.textContent = `${firstNum} ${operator} ${currentInput}`;
    
});

const btnAc = document.getElementById("btn-ac");
btnAc.addEventListener("click", function () {
  currentInput = "";
  firstNumber = "";
  operator = "";
  resultOnDisplay = "";
  result.textContent = "0";
  expression.textContent = "";
});
