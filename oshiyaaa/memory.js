const board =
document.getElementById("game-board");

const difficulty =
document.getElementById("difficulty");

const startBtn =
document.getElementById("start-btn");

const restartBtn =
document.getElementById("restart-btn");

const movesText =
document.getElementById("moves");

const coinsText =
document.getElementById("coins");

const pairsLeftText =
document.getElementById("pairs-left");

const rewardText =
document.getElementById("reward");

let cards = [];

let firstCard = null;
let secondCard = null;

let lockBoard = false;

let moves = 0;
let matchedPairs = 0;
let totalPairs = 0;

function shuffle(array){

    for(
        let i = array.length - 1;
        i > 0;
        i--
    ){

        const j =
        Math.floor(
            Math.random() * (i + 1)
        );

        [array[i],array[j]]
        =
        [array[j],array[i]];
    }

    return array;
}

function loadGame(){

    board.innerHTML = "";

    moves = 0;

    matchedPairs = 0;

    movesText.textContent =
    "Moves: 0";

    let pairCount;

    if(
        difficulty.value === "easy"
    ){

        pairCount = 6;

        board.style.gridTemplateColumns =
        "repeat(4,1fr)";

        rewardText.textContent =
        "Reward: 20 Coins";

    }

    else if(
        difficulty.value === "medium"
    ){

        pairCount = 12;

        board.style.gridTemplateColumns =
        "repeat(4,1fr)";

        rewardText.textContent =
        "Reward: 50 Coins";

    }

    else{

        pairCount = 24;

        board.style.gridTemplateColumns =
        "repeat(6,minmax(45px,65px))";

        rewardText.textContent =
        "Reward: 120 Coins";

    }

    totalPairs = pairCount;

    pairsLeftText.textContent =
    "Pairs Left: " + totalPairs;

    cards = [];

    for(
        let i=1;
        i<=pairCount;
        i++
    ){

        cards.push(
        `img${i}.jpg`
        );

        cards.push(
        `img${i}.jpg`
        );
    }

    shuffle(cards);

    cards.forEach(image => {

        const card =
        document.createElement("div");

        card.classList.add(
        "card"
        );

        card.dataset.image =
        image;

        card.textContent =
        "❓";

        card.addEventListener(
        "click",
        flipCard
        );

        board.appendChild(card);

    });

    updateCoins();
}

function flipCard(){

    if(lockBoard) return;

    if(this === firstCard)
    return;

    this.innerHTML =
    `<img src="assets/images/${this.dataset.image}">`;

    if(!firstCard){

        firstCard = this;
        return;
    }

    secondCard = this;

    moves++;

    movesText.textContent =
    "Moves: " + moves;

    checkMatch();
}

function checkMatch(){

    if(
        firstCard.dataset.image ===
        secondCard.dataset.image
    ){

        matchedPairs++;

        pairsLeftText.textContent =
        "Pairs Left: " +
        (totalPairs - matchedPairs);

        firstCard = null;
        secondCard = null;

        if(
            matchedPairs === totalPairs
        ){

            winGame();
        }

    }

    else{

        lockBoard = true;

        setTimeout(() => {

            firstCard.textContent =
            "❓";

            secondCard.textContent =
            "❓";

            firstCard = null;
            secondCard = null;

            lockBoard = false;

        },800);
    }
}

function winGame(){

    let reward;

    if(
        difficulty.value === "easy"
    ){

        reward = 20;
    }

    else if(
        difficulty.value === "medium"
    ){

        reward = 50;
    }

    else{

        reward = 120;
    }

    let coins =
    parseInt(
        localStorage.getItem(
            "coins"
        )
    ) || 0;

    coins += reward;

    localStorage.setItem(
        "coins",
        coins
    );

    updateCoins();

    setTimeout(() => {

        alert(
        `🎉 You Won!\n\n+${reward} Coins`
        );

    },300);
}

function updateCoins(){

    coinsText.textContent =
    "🪙 Coins: " +
    (
        localStorage.getItem(
        "coins"
        ) || 0
    );
}

startBtn.addEventListener(
"click",
loadGame
);

restartBtn.addEventListener(
"click",
loadGame
);

loadGame();