const progress = document.getElementById("progress");
const number = document.getElementById("number");

let percent = 0;
const max = 100;

function updateProgress() {
  if (percent <= max) {
    number.textContent = percent + "%";
    progress.style.strokeDashoffset = 440 - (440 * percent) / 100;
    percent++;
    setTimeout(updateProgress, 30);
  }
}

updateProgress();
