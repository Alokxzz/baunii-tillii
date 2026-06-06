const musicList = [
    "assets/music/beedi.mp3",
    "assets/music/gulaabo.mp3"
];

// Create ONE persistent audio object
let audio = window.__GLOBAL_AUDIO__;

if (!audio) {
    audio = new Audio();
    audio.loop = true;
    window.__GLOBAL_AUDIO__ = audio;
}

// Load saved state
let musicEnabled = localStorage.getItem("musicEnabled") === "true";
let currentSong = parseInt(localStorage.getItem("currentSong") || "0");

// set song
audio.src = musicList[currentSong];
audio.volume = 0.5;

// auto play if enabled
window.addEventListener("DOMContentLoaded", () => {
    if (musicEnabled) {
        audio.play().catch(err => {
            console.log("Autoplay blocked:", err);
        });
    }
});

// ENABLE MUSIC
function enableMusic(){
    musicEnabled = true;
    localStorage.setItem("musicEnabled", "true");

    audio.play().catch(err => {
        console.log("User interaction required:", err);
    });
}

// DISABLE MUSIC
function disableMusic(){
    musicEnabled = false;
    localStorage.setItem("musicEnabled", "false");
    audio.pause();
}

// CHANGE SONG
function setSong(index){
    currentSong = index;
    localStorage.setItem("currentSong", index);

    audio.src = musicList[currentSong];
    audio.play().catch(err => {
        console.log("Play blocked:", err);
    });
}