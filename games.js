let userS = 0;
let compS = 0;

// Function to generate computer choice
function computer() {
    let choices = ["stone", "paper", "scissor"];
    let random = Math.floor(Math.random() * 3);
    return choices[random];
}

// Function to handle user's click on images
function user() {
    let choose = document.querySelectorAll(".img img"); // select all img inside .img div
    choose.forEach(img => {
        img.addEventListener("click", function () {
            let userChoice = this.id; // user's choice
            let compChoice = computer(); // computer's choice 
            winner(compChoice, userChoice); // calculate winner
            updateScore(); // update score
        });
    });
}

// Function to determine winner
function winner(x, y) {
    if (x === y) {
        alert("Match Draw");
    } else if (
        (y === "stone" && x === "scissor") ||
        (y === "paper" && x === "stone") ||
        (y === "scissor" && x === "paper")
    ) {
        alert("User Wins!");
        userS++;
    } else {
        alert("Computer Wins!");
        compS++;
    }
}

// Function to reset score
function reset() {
    userS = 0;
    compS = 0;
    updateScore();
    alert("Scores Reset! Let's Play Again");
}

// Function to update score in HTML
function updateScore() {
    document.getElementById("userScore").innerText = ("userScore"+userS);
    document.getElementById("compScore").innerText = ("compScore"+compS);
}

// Event listener for Play button
let playing = document.querySelector("#play");
playing.addEventListener("click", function () {
    alert("Let's Play Game!");
    user(); // attach image click events
});

// Event listener for Reset button
let replay = document.querySelector("#reset");
replay.addEventListener("click", reset);
