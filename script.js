const pomodoroBtn = document.getElementById('pomodoro');
const breakBtn = document.getElementById('break');
const timeDisplay = document.getElementById('pomodoro-time');
const startBtn = document.getElementById('start');
const resetBtn = document.getElementById('reset');

const POMODORO_TIME = 25 * 60; // 25 минут
const BREAK_TIME = 5 * 60; // 5 минут

let timerInterval = null; // id интервала
let currentMode = 'pomodoro'; // 'pomodoro' или 'break'
let remainingSeconds = POMODORO_TIME;
let isRunning = false; // идет ли таймер

function updateDisplay() {
    const minutes = Math.floor(remainingSeconds / 60);
    const seconds = remainingSeconds % 60;

    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(seconds).padStart(2, '0');

    timeDisplay.textContent = `${formattedMinutes}:${formattedSeconds}`;
}

function startTimer() {
    if (isRunning) return;

    isRunning = true;
    startBtn.textContent = 'stop';

    timerInterval = setInterval(() => {
        if (remainingSeconds > 0) {
            remainingSeconds--;
            updateDisplay();
        } else {
            stopTimer(false);
            setInitialTimeForMode();
            updateDisplay();
            startBtn.textContent = 'start';
        }
    }, 1000);
}

function stopTimer(changeButtonText = true) {
    if (timerInterval !== null) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    isRunning = false;
    if (changeButtonText) {
        startBtn.textContent = 'start';
    }
}

function resetTimer() {
    stopTimer();
    setInitialTimeForMode();
    updateDisplay();
}

function setInitialTimeForMode() {
    if (currentMode === 'pomodoro') {
        remainingSeconds = POMODORO_TIME;
    } else {
        remainingSeconds = BREAK_TIME;
    }
}

function switchMode(mode) {
    if (currentMode === mode) return;

    stopTimer();

    currentMode = mode;
    setInitialTimeForMode();
    updateDisplay();

    if (currentMode === 'pomodoro') {
        pomodoroBtn.classList.add('active');
        breakBtn.classList.remove('active');
    } else {
        breakBtn.classList.add('active');
        pomodoroBtn.classList.remove('active');
    }
}

startBtn.addEventListener('click', () => {
    if (isRunning) {
        stopTimer();
    } else {
        startTimer();
    }
});

resetBtn.addEventListener('click', resetTimer);

pomodoroBtn.addEventListener('click', () => switchMode('pomodoro'));
breakBtn.addEventListener('click', () => switchMode('break'));

updateDisplay();
pomodoroBtn.classList.add('active');