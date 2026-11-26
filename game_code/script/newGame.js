let timerDetails = [null, null, false];
let curType;
let curIndex = 0;
let timerID;
let mainArr = [];
let cardArr = [];
let CorrectMoves = 0;
let maxNum = null;
let lastClicked;

const suffleArray = (arr) => {
    for (let i = arr.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * i + 1);
        [arr[i], arr[j]] = [arr[j], arr[i]]
    }
    return arr;
}
const letterArr = () => {
    let letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")
}


document.getElementById('newGame').addEventListener("click", () => {
    playSound(click2, 1);
    location.href = 'index.html'
})

const HideHome = () => {
    playSound(click2, 1)
    score_card.style.display = "none"
    game_container.style.display = "none"
    game_grid.innerHTML = "";
    sectionHome.style.display = "none";
    sectionGame.style.display = "none";
    sectionLevels.style.display = "flex";
}

const showHome = () => {
    playSound(click2, 1)
    score_card.style.display = "none"
    game_grid.innerHTML = "";
    sectionHome.style.display = "flex";
    sectionGame.style.display = "none";
    sectionLevels.style.display = "none";
}

const back = () => {
    playSound(click2, 1)
    score_card.style.display = "none"
    selectArea.style.display = "flex";
    game_container.style.display = "none"
    game_grid.innerHTML = "";
    sectionGame.style.display = "none";
    sectionLevels.style.display = "flex";
    timerDetails[0] = null;
    maxNum = null;
    curIndex = 0;
    CorrectMoves = 0;
    let maxNumText = document.getElementById("maxNumText")
    maxNumText.style.display = 'none';
    timer.style.color = '';
    clearInterval(timerID);
    let allBtn = document.querySelectorAll('.select-area button')
    allBtn.forEach((curElem) => {
        curElem.classList.remove('active-btn')
    })
}

game_levels.addEventListener("click", (e) => {
    let type = e.target;
    if (type.classList.contains("choice")) {
        sectionGame.style.display = "flex";
        sectionLevels.style.display = "none";
        playSound(click2, 1);
        curType = type.id;
        selectArea.style.display = "flex"
        if (curType == "a") {
            maxNumcard.style.display = "none";
            howToPlay.innerHTML = "There are 25 cards all have a unique number click cards in correct order to win."
            levelText.innerHTML = "Type : Simple";
        }
        else if (curType == "b") {
            maxNumcard.style.display = "flex";
            howToPlay.innerHTML = "There are 25 cards all cards have a random unique number betwwen 1 to your selected max number select card in correct order to win"
            levelText.innerHTML = "Type : Mix";

        }
        else if (curType == "c") {
            maxNumcard.style.display = "none";
            howToPlay.innerHTML = "There are 20 Cards all have a unique letter randomly from alphabets select cards in correct order of letters to win"
            levelText.innerHTML = "Type : Letters";
        }
    }
})


selectArea.addEventListener("click", (e) => {
    if (e.target.classList.contains("maxNum-btn")) {
        playSound(click2, 0.1)
        let MaxNumbtn = document.querySelectorAll('.maxNum-btn')
        MaxNumbtn.forEach((curElem) => {
            curElem.classList.remove('active-btn')
        })
        e.target.classList.add("active-btn")
        maxNum = Number(e.target.innerText);
    }
    if (e.target.classList.contains("Time-btn")) {
        playSound(click2, 0.1)
        let Timebtn = document.querySelectorAll('.Time-btn')
        Timebtn.forEach((curElem) => {
            curElem.classList.remove('active-btn')
        })
        e.target.classList.add("active-btn")
        let TotalSec = Number(e.target.innerHTML);
        timerDetails = [TotalSec, TotalSec, false];
        timer.innerHTML = timerDetails[0];
    }
    if (e.target.id == "Start-Btn") {
        if ((curType == "a" || curType == "c") && timerDetails[0] !== null) {
            playSound(click, 1)
            selectArea.style.display = "none";
            game_container.style.display = "flex"
            setGameAndStart(curType)
        }
        else if (curType == "b" && maxNum !== null && timerDetails[0] !== null) {
            playSound(click, 1)
            selectArea.style.display = "none";
            game_container.style.display = "flex"
            setGameAndStart(curType)
        }
        else {
            playSound(click2, 0.4);
        }
    }
})

const setGameAndStart = (type) => {
    startTimer();
    if (type == "a") {
        let tempArray = Array.from({ length: 25 }, (_, i) => i + 1);
        let j = Math.floor(Math.random() * 24 + 1);
        [tempArray[0], tempArray[j]] = [tempArray[j], tempArray[0]]
        cardArr = suffleArray(tempArray);
        mainArr = cardArr.slice().sort((a, b) => a - b);
        game_grid.style.gridTemplateRows = `repeat(5,1fr)`;
        game_grid.style.gridTemplateColumns = `repeat(5,1fr)`;
        startGame();
    }
    else if (type == "b") {
        let maxnumText = document.getElementById("maxNumText");
        maxnumText.innerHTML = `Maxmimum Number : ${maxNum}`
        maxnumText.style.display = 'flex'
        let tempArray = Array.from({ length: maxNum }, (_, i) => i + 1);
        let j = Math.floor(Math.random() * (maxNum -1) + 1);
        [tempArray[0], tempArray[j]] = [tempArray[j], tempArray[0]]
        cardArr = suffleArray(tempArray);
        cardArr = cardArr.slice(0, 25);
        mainArr = cardArr.slice().sort((a, b) => a - b);
        game_grid.style.gridTemplateRows = `repeat(5,1fr)`;
        game_grid.style.gridTemplateColumns = `repeat(5,1fr)`;
        startGame();
    }
    else if (type = "c") {
        let tempArray = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
        let j = Math.floor(Math.random() * 24 + 1);
        [tempArray[0], tempArray[j]] = [tempArray[j], tempArray[0]]
        cardArr = suffleArray(tempArray);
        cardArr = cardArr.slice(0, 20);
        mainArr = [...cardArr].sort();
        game_grid.style.gridTemplateRows = `repeat(5,1fr)`;
        game_grid.style.gridTemplateColumns = `repeat(4,1fr)`;
        startGame();
    }
}

const startGame = () => {
    for (let i = 0; i < cardArr.length; i++) {
        let card = document.createElement('div');
        card.innerText = cardArr[i];
        card.classList.add('card');
        card.id = i;
        game_grid.append(card);
    }
}

const startTimer = () => {
    timerDetails[2] = true;
    timerID = setInterval(() => {
        timerDetails[1]--;
        timer.innerText = timerDetails[1];
        if (timerDetails[1] < 10) {
            timer.style.color = "red";
        }
        if (timerDetails[1] <= 0) {
            showLose()
        }
    }, 1000)
}

const resetGame = () => {
    playSound(click, 1)
    clearInterval(timerID);
    curIndex = 0;
    timer.innerHTML = timerDetails[0]
    timerDetails[1] = timerDetails[0]
    timer.style.color = ""
    game_grid.innerHTML = "";
    setGameAndStart(curType);
    CorrectMoves = 0;
    game_container.style.display = "flex"
    score_card.style.display = "none";
}

game_grid.addEventListener("click", (e) => {
    if (e.target.classList.contains("card") && !e.target.classList.contains("clicked")) {
        lastClicked = e.target;
        checkCorrect(e.target);
    }
})

const checkCorrect = (card) => {
    if (card.innerText == mainArr[curIndex]) {
        playSound(Correct, 1)
        card.classList.add('clicked');
        curIndex++;
        CorrectMoves++;
        ShowWin();
    }
    else {
        showLose();
    }
}

const ShowWin = () => {
    let allMsg = ["Very Nice", "Brilliant", "Supeb", "Congratulation", "Very Nice"];
    let msg = allMsg[Math.floor(Math.random() * allMsg.length)]
    if (curIndex >= mainArr.length) {
        clearInterval(timerID);
        game_container.style.display = "none"
        score_card.style.display = "flex";
        score_card.innerHTML = `<h2 id="msg">${msg}</h2>
        <p>Time Taken : ${timerDetails[0] - timerDetails[1]}s </p> 
          <div>
        <button class="reset-btn" onclick="back()">Back</button>
         <button class="reset-btn" onclick="resetGame()">Reset</button>
         </div> `
        playSound(victory, 1);
    }
}
const showLose = () => {
    clearInterval(timerID);
    playSound(lose, 1);
    game_container.style.display = "none"
    score_card.style.display = "flex";
    score_card.innerHTML = `<h2 id="msg" style="color:yellow">☹ Sorry! <br />
    <span style="color: var(--font-color); margin-top: 0.1rem;">Game Over</span></h2>
    <p>Time Taken : ${timerDetails[0] - timerDetails[1]}s </p> 
    <p>Correct : ${CorrectMoves}</p>
    <p>Next Number : ${mainArr[curIndex]}</p>
    <p>You Choose : ${lastClicked.innerHTML}</p>
      <div>
    <button class="reset-btn" onclick="back()">Back</button>
     <button class="reset-btn" onclick="resetGame()">Reset</button>
     </div> `
}