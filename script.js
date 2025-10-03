let timerInterval;
let remainingTime = 0;
let isRunning = false;

function setTimer() {
  const minutes = parseInt(document.getElementById("minutesInput").value) || 0;
  remainingTime = minutes * 60;
  updateDisplay();
}

function startTimer() {
  if (isRunning || remainingTime <= 0) return;
  isRunning = true;
  timerInterval = setInterval(() => {
    remainingTime--;
    updateDisplay();
    if (remainingTime <= 0) {
      clearInterval(timerInterval);
      document.getElementById("alarmSound").play();
      isRunning = false;
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
  isRunning = false;
}

function resetTimer() {
  clearInterval(timerInterval);
  remainingTime = 0;
  isRunning = false;
  updateDisplay();
}

function updateDisplay() {
  const minutes = Math.floor(remainingTime / 60);
  const seconds = remainingTime % 60;
  document.getElementById("timer").textContent = 
    String(minutes).padStart(2, '0') + ":" + String(seconds).padStart(2, '0');
}
