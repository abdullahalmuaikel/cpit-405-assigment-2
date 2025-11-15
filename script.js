document.getElementById("btn").addEventListener("click", getAdvice);

function getAdvice() {
  fetch("https://api.adviceslip.com/advice")
    .then(res => res.json())
    .then(data => {
      document.getElementById("advice").innerText = data.slip.advice;
    })
    .catch(() => {
      document.getElementById("advice").innerText = "Failed to load advice.";
    });
}
