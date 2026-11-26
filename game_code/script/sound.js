const lose = new Audio("./assets/Lose.aac");
const click = new Audio("./assets/Click.aac");
const Correct = new Audio("./assets/Correct.aac");
const victory = new Audio("./assets/Victory.aac");
const click2 = new Audio("./assets/Click2.aac");

const playSound = (sound, v) => {
    sound.volume = v;
    sound.pause();
    sound.currentTime = 0;
    sound.play().catch(e => console.error("Error playing sound:", e))
}