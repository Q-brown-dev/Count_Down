
"use strict";

const dateInput = document.querySelector("#targetDate");
const startBtn = document.querySelector("#startBtn");

const daysDisplay = document.querySelector("#days");
const hoursDisplay = document.querySelector("#hours");
const minutesDisplay = document.querySelector("#minutes");
const secondsDisplay = document.querySelector("#seconds");
const message = document.querySelector("#message");

let timer;

function countDown() {
    const targetDate = new Date(dateInput.value).getTime();

    const now = Date.now();
    const difference = targetDate - now;

    if (difference <= 0) {
        clearInterval(timer);

        daysDisplay.textContent = 0;
        hoursDisplay.textContent = 0;
        minutesDisplay.textContent = 0;
        secondsDisplay.textContent = 0;

        message.textContent = "Time's up!";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) / (1000 * 60)
    );
    const seconds = Math.floor(
        (difference % (1000 * 60)) / 1000
    );

    daysDisplay.textContent = days;
    hoursDisplay.textContent = hours;
    minutesDisplay.textContent = minutes;
    secondsDisplay.textContent = seconds;
}

startBtn.addEventListener("click", function () {
    if (!dateInput.value) {
        message.textContent = "Please choose a date and time.";
        return;
    }

    const targetDate = new Date(dateInput.value).getTime();

    if (targetDate <= Date.now()) {
        message.textContent = "Please choose a future date and time.";
        return;
    }

    clearInterval(timer);
    message.textContent = "";

    countDown();
    timer = setInterval(countDown, 1000);
});
