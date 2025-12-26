let quoteDisplayEl = document.getElementById("quoteDisplay");
let quoteInputEl = document.getElementById("quoteInput");
let timerEl = document.getElementById("timer");
let resultEl = document.getElementById("result");
let submitBtnEl = document.getElementById("submitBtn");
let resetBtnEl = document.getElementById("resetBtn");
let spinnerEl = document.getElementById("loadingSpinner");

let startTime, timerInterval;

// Function to fetch and display a new quote
function fetchNewQuote() {
    spinnerEl.classList.add("d-inline-block"); // Show spinner
    quoteDisplayEl.textContent = ""; // Clear previous quote
    resultEl.textContent = "";
    quoteInputEl.value = "";
    clearInterval(timerInterval); // Reset timer
    timerEl.textContent = "0 seconds";

    fetch("https://apis.ccbp.in/random-quote")
        .then(response => response.json())
        .then(data => {
            spinnerEl.classList.remove("d-inline-block"); // Hide spinner
            quoteDisplayEl.textContent = data.content;
            startTimer();
        })
        .catch(error => {
            spinnerEl.classList.remove("d-inline-block"); // Hide spinner
            quoteDisplayEl.textContent = "Failed to load quote. Try again!";
        });
}

// Function to start the timer
function startTimer() {
    startTime = new Date().getTime();
    timerInterval = setInterval(() => {
        let elapsedTime = Math.floor((new Date().getTime() - startTime) / 1000);
        timerEl.textContent = `${elapsedTime} seconds`;
    }, 1000);
}

// Function to check if input matches the quote
function checkTyping() {
    if (quoteInputEl.value.trim() === quoteDisplayEl.textContent.trim()) {
        clearInterval(timerInterval);
        resultEl.textContent = "You typed correctly!";
        resultEl.classList.add("text-success");
    } else {
        resultEl.textContent = "Keep trying!";
        resultEl.classList.add("text-danger");
    }
}

// Event Listeners
submitBtnEl.addEventListener("click", checkTyping);
resetBtnEl.addEventListener("click", fetchNewQuote);

// Fetch quote on page load
fetchNewQuote();