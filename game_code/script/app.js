const startGame = () => {
    for (let i = 0; i < card_details.length; i++) {
        let card = document.createElement('div');
        card.innerText = "?";
        card.classList.add('card');
        card.id = i;
        game_grid.append(card);
    }
    timer.innerHTML = totalTime;
}
game_grid.addEventListener("click", (e) => {
    if (!isWaiting) {
        if (e.target.classList.contains("card") && (!e.target.classList.contains("matched"))) {
            playSound(click2, 0.1)
            if (!isRunnig) {
                FirstClickedCard = e.target;
                showCardNum(FirstClickedCard);
                isRunnig = true;
                if (!timerDetails[1]) {
                    startTimer();
                }
            }
            else if (FirstClickedCard !== e.target) {
                isWaiting = true;
                compareCard(e.target);
            }
        }
    }
})

const compareCard = (card) => {
    moves++;
    showCardNum(card);
    checkMatch(card);
}

const showCardNum = (card) => {
    card.innerText = card_details[card.id]
    card.style.background = "#2a09a3"
}


const checkMatch = (card) => {
    if (card.innerText == FirstClickedCard.innerText) {
        card.classList.add("matched");
        FirstClickedCard.classList.add("matched");
        playSound(Correct, 1)
        card.style.background = "#0c8f24";
        FirstClickedCard.style.background = "#0c8f24";
        isRunnig = false;
        isWaiting = false;
        reminigCards -= 2;
        totalScrore += 2;
        CorrectMoves++;
        checkWin();
    }
    else {
        isRunnig = false;
        setTimeout(() => {
            card.innerText = "?";
            card.style.background = null;
            FirstClickedCard.style.background = null;
            FirstClickedCard.innerText = "?";
            isWaiting = false;
        }, 300)
        totalScrore -= 2;
    }
}


const startTimer = () => {
    timerDetails[1] = true;
    timerID = setInterval(() => {
        timerDetails[0]--;
        timer.innerText = timerDetails[0];
        if (timerDetails[0] < 10) {
            timer.style.color = "red";
        }
        if (timerDetails[0] == 0) {
            checkWin()
        }
    }, 1000)

}
const stars = () => {
let point = Math.floor(totalScrore + (timerDetails[0] * 500) / totalTime);
    if (point >= 400) {
        return "⭐⭐⭐⭐⭐"
    }
    else if (point >= 350) {
        return "⭐⭐⭐⭐ &star;"
    }
    else if (point >= 300) {
        return "⭐⭐⭐ &star; &star;"
    }
    else if (point >= 250) {
        return "⭐⭐ &star; &star; &star;"
    }
    else if (point >= 200) {
        return "⭐ &star; &star; &star; &star;"
    }
    else {
        return "&star; &star; &star; &star; &star; 😥😥"
    }
}


const checkWin = () => {
    let allMsg = ["Very Nice", "Brilliant", "Supeb", "Congratulation", "Very Nice"];
    let msg = allMsg[Math.floor(Math.random() * allMsg.length)]
    if (reminigCards <= 0) {
        let star = stars();
        clearInterval(timerID);
        game_container.style.display = "none"
        score_card.style.display = "flex";
        score_card.innerHTML = `<h2 id="msg">${msg}</h2>
         <p>${star}</p>
        <p>Time Taken : ${totalTime - timerDetails[0]}s </p> 
        <p>Total Moves : ${moves}</p>
        <p>Correct Moves : ${CorrectMoves}</p>
         <p>Score : ${Math.floor(totalScrore + (timerDetails[0] * 500) / totalTime)}</p>
        <div>
        <button class="reset-btn" onclick="back()">Back</button>
         <button class="reset-btn" onclick="resetGame()">Reset</button>
         </div>`
        playSound(victory, 1);
    }
    else if (timerDetails[0] == 0) {
        clearInterval(timerID);
        game_container.style.display = "none"
        score_card.style.display = "flex";
        score_card.innerHTML = ` <h2 id="msg" style="color:yellow">☹ Sorry! <br />
        <span style="color: var(--font-color); margin-top: 0.1rem;">You Lose</span></h2>
    <p>Time Taken : ${totalTime}s </p>
     <p>Total Moves : ${moves}</p>
      <p>Correct Moves : ${CorrectMoves}</p>
    <p>Score : 00 </p>
    <br>
    <button class="reset-btn" onclick="resetGame()">Try Again!</button>
    <button class="reset-btn" onclick="back()">Back</button>`
        playSound(lose, 1);
    }
}

const resetGame = () => {
    clearInterval(timerID);
    score_card.style.display = "none"
    game_container.style.display = "flex"
    timerDetails = [totalTime, false];
    timer.innerText = timerDetails[0];
    timer.style.color = "";
    card_details = [];
    isRunnig = false;
    moves = 0;
    CorrectMoves = 0;
    game_grid.innerHTML = "";
    playSound(click, 0.8)
    if (curLevelId == "a") {
        setGameAndStart(6, 1);
    }
    else if (curLevelId == "b") {
        setGameAndStart(8, 1);
    }
    else if (curLevelId == "c") {
        let sw = Math.floor(Math.random() * (10 - 5 + 1)) + 5;
        setGameAndStart(8, sw);
    }
    else if (curLevelId == "d") {
        let sw = Math.floor(Math.random() * (10 - 5 + 1)) + 5;
        setGameAndStart(8, sw);
    }
    else if (curLevelId == "e") {
        card_details = suffleArray(hardArray(0));
        reminigCards = card_details.length;
        startGame();
    }
}
const back = () => {
    playSound(click2, 1)
    clearInterval(timerID);
    score_card.style.display = "none"
    game_container.style.display = "flex"
    timerDetails = [totalTime, false];
    timer.innerText = timerDetails[0];
    timer.style.color = "";
    card_details = [];
    isRunnig = false;
    game_grid.innerHTML = "";
    sectionGame.style.display = "none";
    sectionLevels.style.display = "flex";
    moves = 0;
    CorrectMoves = 0;
}