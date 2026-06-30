let display = document.getElementById("display");

// Add value
function appendValue(value) {
  display.value += value;
}

// Clear screen
function clearDisplay() {
  display.value = "";
}

// Delete last character
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {
  try {
    display.value = eval(display.value);
  } catch (error) {
    display.value = "Error";
  }
}

// Keyboard input support
document.addEventListener("keydown", function(event) {
  if (event.key.match(/[0-9+\-*/.]/)) {
    display.value += event.key;
  } else if (event.key === "Enter") {
    calculate();
  } else if (event.key === "Backspace") {
    deleteLast();
  } else if (event.key === "Escape") {
    clearDisplay();
  }
});