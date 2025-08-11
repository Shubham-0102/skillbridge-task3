const countDisplay = document.getElementById("count");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");
const warningMsg = document.getElementById("warning");

let count = 0;

function updateDisplay() {
  countDisplay.textContent = count;
  warningMsg.style.display = "none";
}

increaseBtn.addEventListener("click", () => {
  count++;
  updateDisplay();
});

decreaseBtn.addEventListener("click", () => {
  if (count > 0) {
    count--;
    updateDisplay();
  } else {
    warningMsg.textContent = "Count can’t go below 0.";
    warningMsg.style.display = "block";
  }
});

resetBtn.addEventListener("click", () => {
  count = 0;
  updateDisplay();
});
