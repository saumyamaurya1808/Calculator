const display = document.getElementById("display");
const buttons = document.querySelectorAll(".col");

let currentInput = "";

function updateDisplay() {
  display.textContent = currentInput || "0";
}

buttons.forEach((btn) => {
  const value = btn.getAttribute("data-value");

  if (value !== null) {
    btn.addEventListener("click", () => {
      currentInput += value;
      updateDisplay();
    });
  }
});

document.getElementById("clear").addEventListener("click", () => {
  currentInput = "";
  updateDisplay();
});

document.getElementById("delete").addEventListener("click", () => {
  currentInput = currentInput.slice(0, -1);
  updateDisplay();
});

document.getElementById("equals").addEventListener("click", () => {
  try {
    currentInput = eval(currentInput).toString();
  } catch (e) {
    currentInput = "Error";
  }
  updateDisplay();
});

// Initialize display
updateDisplay();
