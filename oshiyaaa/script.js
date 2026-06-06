const hearts = [
    "♡ □ □ □ □",
    "♡ ♡ □ □ □",
    "♡ ♡ ♡ □ □",
    "♡ ♡ ♡ ♡ □",
    "♡ ♡ ♡ ♡ ♡"
];

let progress = 0;

const heartLoader = document.getElementById("heart-loader");
const loadingText = document.getElementById("loading-text");

const interval = setInterval(() => {

    heartLoader.textContent = hearts[progress];

    loadingText.textContent =
        `Loading ${(progress + 1) * 20}%`;

    progress++;

    if(progress === 5){

        clearInterval(interval);

        setTimeout(() => {

            document.getElementById("loading-screen")
                .style.display = "none";

            document.getElementById("main-content")
                .style.display = "block";

        }, 500);
    }

}, 500);

const theme =
localStorage.getItem("theme")
|| "pink";

if(theme === "sky"){

document.body.style.background =
"linear-gradient(135deg,#bde0fe,#caf0f8)";

}
else if(theme === "night"){

document.body.style.background =
"linear-gradient(135deg,#2b2d42,#1a1b26)";

}

const avatars = document.querySelectorAll(".avatar-card");
const continueBtn = document.getElementById("continue-btn");

if (avatars.length) {

    avatars.forEach(card => {

        card.addEventListener("click", () => {

            avatars.forEach(a =>
                a.classList.remove("selected")
            );

            card.classList.add("selected");

            const name = card.dataset.name;
            const image = card.dataset.image;

            localStorage.setItem(
                "selectedCharacter",
                name
            );

            localStorage.setItem(
                "selectedAvatar",
                image
            );

            continueBtn.style.display =
                "inline-block";
        });

    });

}

continueBtn.addEventListener("click", () => {
    const params = new URLSearchParams(window.location.search);
    const game = params.get("game");

    if (game === "talking-bauniiii") {
        window.location.href = "talking-bauniiii.html";
    } else if (game === "shooter") {
        window.location.href = "shooter.html";
    } else if (game === "memory") {
        window.location.href = "memory.html";
    } else {
        window.location.href = "games.html"; // fallback
    }
});

const coinCount =
document.getElementById(
    "coin-count"
);

if(coinCount){

    coinCount.textContent =
    localStorage.getItem("coins")
    || 0;
}

// ================= MUSIC SYSTEM =================

const musicList = [
    "assets/music/beedi.mp3",
    "assets/music/gulaabo.mp3"
];

const audio = document.getElementById("bg-music");
let currentSong = 0;

function playMusic(index = currentSong){

    if(!audio) return;

    currentSong = index;
    audio.src = musicList[currentSong];
    audio.volume = 0.5;

    audio.play().catch(err => {
        console.log("Autoplay blocked:", err);
    });
}

function pauseMusic(){
    if(audio) audio.pause();
}

function setSong(index){
    playMusic(index);
}

// =======================
// PLAY MUSIC
// =======================
function playMusic(){

    if(!audio) return;

    audio.src = musicList[currentSong];
    audio.volume = 0.5;

    audio.play().catch(err=>{
        console.log("Play blocked:", err);
    });
}

// =======================
// PAUSE MUSIC
// =======================
function pauseMusic(){
    if(audio){
        audio.pause();
    }
}

// =======================
// SELECT SONG FROM CARD
// =======================
function setSong(index){

    currentSong = index;

    audio.src = musicList[currentSong];
    audio.volume = 0.5;

    audio.play().catch(err=>{
        console.log("Play blocked:", err);
    });
}