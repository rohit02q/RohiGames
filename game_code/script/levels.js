game_levels.addEventListener("click", (e) => {
    let level = e.target;
    if (level.classList.contains("choice")) {
        sectionGame.style.display = "flex";
        sectionLevels.style.display = "none";
        playSound(click, 1);
        setLevels(level);
    }
})

const setLevels = (level) => {
    if (level.id == "a") {
        setGrid(4, 3);
        totalTime = 60;
        timerDetails = [totalTime, false]
        timer.innerHTML = totalTime;
        curLevelId = "a";
        levelText.innerHTML = "Level : Very Easy";
        setGameAndStart(6, 1);
    }
    else if (level.id == "b") {
        setGrid(4, 4);
        totalTime = 60;
        timerDetails = [totalTime, false]
        timer.innerHTML = totalTime;
        curLevelId = "b";
        setGameAndStart(8, 1);
        levelText.innerHTML = "Level : Easy";
    }
    else if (level.id == "c") {
        setGrid(4, 4);
        totalTime = 45;
        timerDetails = [totalTime, false]
        timer.innerHTML = totalTime;
        curLevelId = "c";
        let sw = Math.floor(Math.random() * (10 - 5 + 1)) + 6;
        setGameAndStart(8, sw);
        levelText.innerHTML = "Level : Normal";
    }
    else if (level.id == "d") {
        setGrid(4, 4);
        totalTime = 25;
        timerDetails = [totalTime, false]
        timer.innerHTML = totalTime;
        curLevelId = "d";
        let sw = Math.floor(Math.random() * (10 - 5 + 1)) + 6;
        setGameAndStart(8, sw);
        levelText.innerHTML = "Level : Hard";
    }
    else if (level.id == "e") {
        setGrid(4, 4);
        totalTime = 30;
        timerDetails = [totalTime, false]
        timer.innerHTML = totalTime;
        curLevelId = "e";
        card_details = suffleArray(hardArray(0));
        reminigCards = card_details.length;
        startGame();
        levelText.innerHTML = "Level : Advance";
    }
    else {
        console.log("Choose Your Level")
    }
}
const setGrid = (r, c) => {
    game_grid.style.gridTemplateRows = `repeat(${r},1fr)`;
    game_grid.style.gridTemplateColumns = `repeat(${c},1fr)`;
}
const setGameAndStart = (l, sw) => {
    genrateArray(l, sw);
    card_details = suffleArray(card_details);
    reminigCards = card_details.length;
    startGame();
}

const HideHome = () => {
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
    sectionHome.style.display = "none";
    sectionGame.style.display = "none";
    sectionLevels.style.display = "flex";
    moves = 0;
    CorrectMoves = 0;
}
const showHome = () => {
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
    sectionHome.style.display = "flex";
    sectionGame.style.display = "none";
    sectionLevels.style.display = "none";
    moves = 0;
    CorrectMoves = 0;
}

document.getElementById('newGame').addEventListener("click", () => {
    playSound(click2,1);
    location.href = 'newGame.html'
})