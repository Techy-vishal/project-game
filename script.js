let num = Math.floor(Math.random() * 10) + 1;

function checkGuess() {
    let guess = document.getElementById("guess").value;

    if (guess == num) {
        document.getElementById("result").innerText = "Correct 🎉";
    } else {
        document.getElementById("result").innerText = "Try Again ❌";
    }
}