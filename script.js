const countEl = document.getElementById("count");
const minusBtn = document.getElementById("minus");
const resetBtn = document.getElementById("reset");
const plusBtn = document.getElementById("plus");
const messageEl = document.getElementById("message");

let count = 0;

// Update UI
function updateCounter() {
    countEl.textContent = count;

    // Small animation
    countEl.style.transform = "scale(1.2)";

    setTimeout(() => {
        countEl.style.transform = "scale(1)";
    }, 150);

    // Milestone messages
    if (count === 10) {
        messageEl.textContent = "🎉 Great! You reached 10!";
    } else if (count === 20) {
        messageEl.textContent = "🚀 Amazing! You reached 20!";
    } else if (count === 30) {
        messageEl.textContent = "🏆 Counter Master! 40 reached!";
    } else if (count === 0) {
        messageEl.textContent = "";
    }
}

// Increase
plusBtn.addEventListener("click", () => {
    count = count + 2;
    updateCounter();
});

// Decrease (prevent below zero)
minusBtn.addEventListener("click", () => {
    if (count > 0) {
        count = count - 2;
        updateCounter();
    }
});

// Reset
resetBtn.addEventListener("click", () => {
    count = 0;
    updateCounter();
});