// Get display element and all buttons
const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let current = ""; // current expression string shown/edited

// Safe check: allowed characters for evaluation
function isSafeExpression(expr) {
  // allow digits, operators + - * / . % and spaces and parentheses
  return /^[0-9+\-*/.%()\s]+$/.test(expr);
}

// Update display helper
function updateDisplay(text) {
  display.textContent = text || "0";
}

// Handle button clicks
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const val = btn.getAttribute("data-value");
    const action = btn.getAttribute("data-action");

    if (action === "clear") {
      current = "";
      updateDisplay(current);
      return;
    }

    if (action === "back") {
      current = current.slice(0, -1);
      updateDisplay(current);
      return;
    }

    if (action === "percent") {
      // convert current value to percentage (if possible)
      try {
        if (current.trim() === "") return;
        // evaluate safely single number or expression => then divide by 100
        if (!isSafeExpression(current)) {
          updateDisplay("Error");
          return;
        }
        const valEval = eval(current); // safe because pregex checked
        const pct = valEval / 100;
        current = String(pct);
        updateDisplay(current);
      } catch (e) {
        updateDisplay("Error");
      }
      return;
    }

    if (action === "calculate") {
      // Calculate result
      try {
        if (!isSafeExpression(current) || current.trim() === "") {
          updateDisplay("Error");
          return;
        }
        // Prevent divide by zero (simple check)
        if (/\/\s*0+(\.0+)?(?:\D|$)/.test(current)) {
          updateDisplay("Cannot divide by 0");
          current = "";
          return;
        }
        const result = eval(current); // eval used after safety regex check
        // show result and set current to result for further operations
        current = String(result);
        updateDisplay(current);
      } catch (e) {
        updateDisplay("Error");
        current = "";
      }
      return;
    }

    // If it's a value button (0-9 . or operator)
    if (val) {
      // Prevent multiple dots in a number segment (basic)
      if (val === ".") {
        // find last token after operators
        const parts = current.split(/[\+\-\*\/\s]/);
        const last = parts[parts.length - 1];
        if (last.includes(".")) return; // ignore additional dot
      }

      // append value
      current += val;
      updateDisplay(current);
    }
  });
});

// Optional: allow keyboard input (numbers, operators, Enter, Backspace)
document.addEventListener("keydown", (e) => {
  const key = e.key;

  if ((/^[0-9+\-*/.%()]$/).test(key)) {
    current += key;
    updateDisplay(current);
    return;
  }

  if (key === "Backspace") {
    current = current.slice(0, -1);
    updateDisplay(current);
    return;
  }

  if (key === "Enter" || key === "=") {
    // trigger calculate
    const calcBtn = document.querySelector('[data-action="calculate"]');
    if (calcBtn) calcBtn.click();
    return;
  }

  if (key.toLowerCase() === "c") {
    // press C to clear
    const clearBtn = document.querySelector('[data-action="clear"]');
    if (clearBtn) clearBtn.click();
    return;
  }
});
