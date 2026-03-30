const GAME_SETTINGS = {
    images : [
        "static/0.png",
        "static/1.png",
        "static/2.png",
        "static/3.png",
        "static/4.png",
        "static/5.png"
        ],
    tresholds : [10, 20, 30, 40, 50]
    }

let score = 0;
let currentImageIndex = 0;
const clickButton = document.getElementById("click-button");
const scoreText = document.getElementById("score");
const mainImage = document.getElementById("main-images");
const progressFill = document.getElementById("progress-fill");
const progressText = document.getElementById("progress-text");

function handleClick(){
    score++;
    scoreText.textContent = score;
    console.log("Score: " + score);

    updateProgress();

    if (score == GAME_SETTINGS.tresholds[currentImageIndex]){
        updateImage();
        console.log("CurrentImage: " + currentImageIndex);
    }
    
}

function updateProgress(){
    const treshold = GAME_SETTINGS.tresholds[currentImageIndex];
    let percent = (score / treshold) * 100;
    progressFill.style.width = `${percent}%`;
    if (score >= GAME_SETTINGS.tresholds[-1]){
        progressText.textContent = `${Math.round(percent)}%`;
    }else{
        progressText.textContent = "100%";
    }
    
}  

function updateImage(){
    currentImageIndex++;
    mainImage.src = GAME_SETTINGS.images[currentImageIndex];   
}

function initGame(){
    console.log("START GAME");
    mainImage.src = GAME_SETTINGS.images[0];
    clickButton.addEventListener('click', handleClick);
}

window.addEventListener('load', initGame);