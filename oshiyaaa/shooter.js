const game = document.getElementById("game");
const player = document.getElementById("player");

const scoreText = document.getElementById("score");
const levelText = document.getElementById("level");
const livesText = document.getElementById("lives");
const coinsText = document.getElementById("coins");

const difficultyMenu =
document.getElementById("difficulty-menu");

const difficultySelect =
document.getElementById("difficulty");

const startBtn =
document.getElementById("start-btn");

const leftBtn =
document.getElementById("left-btn");

const rightBtn =
document.getElementById("right-btn");

const fireBtn =
document.getElementById("fire-btn");

// ------------------
// GAME DATA
// ------------------

let score = 0;
let level = 1;
let lives = 3;

let difficulty = "easy";

let bullets = [];
let enemies = [];

let gameRunning = false;

let enemySpeed = 2;
let spawnRate = 1500;
let enemiesPerSpawn = 2;
let boss = null;
let bossHP = 0;
let bossMaxHP = 0;
let bossActive = false;

let eternalBoss = false;

const bossContainer =
document.getElementById("boss-container");

const bossBar =
document.getElementById("boss-bar");

let playerX =
window.innerWidth / 2;

// ------------------
// ENEMY IMAGES
// ------------------

const enemyImages = [

"assets/images/enemy1.png",
"assets/images/enemy2.png",
"assets/images/enemy3.png",
"assets/images/enemy4.png",
"assets/images/enemy5.png"

];

// ------------------
// COINS
// ------------------

function updateCoins(){

coinsText.textContent =
"🪙 " +
(
localStorage.getItem("coins")
|| 0
);

}

updateCoins();

// ------------------
// START GAME
// ------------------

startBtn.addEventListener(
"click",
() => {

difficulty =
difficultySelect.value;

difficultyMenu.style.display =
"none";

setupDifficulty();

gameRunning = true;

spawnLoop();

gameLoop();

}
);

// ------------------
// DIFFICULTY
// ------------------

function setupDifficulty(){

    if(difficulty === "easy"){

        enemySpeed = 3;
        spawnRate = 2000;
        enemiesPerSpawn = 1;

    }

    else if(difficulty === "medium"){

        enemySpeed = 4;
        spawnRate = 2000;
        enemiesPerSpawn = 1;

    }

    else{

        enemySpeed = 5;
        spawnRate = 3000;
        enemiesPerSpawn = 1;

    }

}

// ------------------
// PLAYER POSITION
// ------------------

function updatePlayer(){

    if(playerX < 0)
        playerX = 0;

    if(playerX > window.innerWidth - 80)
        playerX = window.innerWidth - 80;

    player.style.left =
    playerX + "px";

}

// ------------------
// KEYBOARD
// ------------------

document.addEventListener(
"keydown",
e => {

if(!gameRunning) return;

if(e.key === "ArrowLeft"){

playerX -= 25;

}

if(e.key === "ArrowRight"){

playerX += 25;

}

if(e.key === " "){

shoot();

}

}
);

// ------------------
// MOBILE BUTTONS
// ------------------

leftBtn.addEventListener(
"touchstart",
() => {

playerX -= 35;

}
);

rightBtn.addEventListener(
"touchstart",
() => {

playerX += 35;

}
);

fireBtn.addEventListener(
"touchstart",
shoot
);

fireBtn.addEventListener(
"click",
shoot
);

// ------------------
// SHOOT
// ------------------

function shoot(){

if(!gameRunning) return;

const bullet =
document.createElement("div");

bullet.classList.add(
"bullet"
);

bullet.style.left =
(playerX + 36)
+ "px";

bullet.style.top =
(window.innerHeight - 120)
+ "px";

game.appendChild(
bullet
);

bullets.push(
bullet
);

}

// ------------------
// ENEMIES
// ------------------

function createEnemy(){

if(!gameRunning) return;

const enemy =
document.createElement("div");

enemy.classList.add(
"enemy"
);

enemy.style.left =
Math.random()
*
(window.innerWidth - 80)
+ "px";

enemy.style.top = "-80px";

const img =
document.createElement("img");

img.src =
enemyImages[
Math.floor(
Math.random()
*
enemyImages.length
)
];

enemy.appendChild(img);

game.appendChild(enemy);

enemies.push(enemy);

}

function spawnBoss(){

if(bossActive) return;

bossActive = true;

bossContainer.style.display =
"block";

boss =
document.createElement("div");

boss.id = "boss";

boss.style.position =
"absolute";

boss.style.width =
"220px";

boss.style.height =
"220px";

boss.style.left =
(window.innerWidth/2 - 110)
+ "px";

boss.style.top =
"20px";

const img =
document.createElement("img");

img.src =
"assets/images/boss.png";

img.style.width =
"100%";

img.style.height =
"100%";

img.style.objectFit =
"contain";

boss.appendChild(img);

game.appendChild(boss);

// HARD LEVEL 10

if(
difficulty === "hard"
&&
level === 10
){

eternalBoss = true;

bossHP = 999999999;
bossMaxHP = bossHP;

}

else if(level === 10){

bossHP = 500;
bossMaxHP = 500;

}

else{

bossHP = 250;
bossMaxHP = 250;

}

updateBossBar();

}

function updateBossBar(){

const percent =

(bossHP / bossMaxHP)
* 100;

bossBar.style.width =
percent + "%";

}

// ------------------
// SPAWN LOOP
// ------------------

function spawnLoop(){

    if(
        !bossActive ||
        difficulty !== "hard"
    ){

        for(
            let i = 0;
            i < enemiesPerSpawn;
            i++
        ){

            createEnemy();

        }

    }

    if(gameRunning){

        setTimeout(
            spawnLoop,
            spawnRate
        );

    }

}

// ------------------
// LEVEL SYSTEM
// ------------------

function updateLevel(){

const newLevel =

Math.floor(
score / 100
) + 1;

if(
newLevel > level
&&
newLevel <= 10
){

level = newLevel;

levelText.textContent =
"Level: " + level;

enemySpeed += 0.4;

if(
difficulty === "hard" &&
level >= 5 &&
level <= 10 &&
!bossActive
){
    spawnBoss();
}

}
}

// ------------------
// LIVES
// ------------------

function updateLives(){

let hearts = "";

for(
let i=0;
i<lives;
i++
){

hearts += "❤️";

}

livesText.textContent =
hearts;

}

// ------------------
// GAME OVER
// ------------------

function gameOver(){

gameRunning = false;

// save leaderboard

let leaderboard =

JSON.parse(
localStorage.getItem(
"leaderboard"
)
)
|| [];

leaderboard.push({

name:
localStorage.getItem(
"username"
)
||
"Player",

score: score

});

leaderboard.sort(
(a,b)=>
b.score-a.score
);

leaderboard =
leaderboard.slice(
0,
10
);

localStorage.setItem(

"leaderboard",

JSON.stringify(
leaderboard
)

);

alert(
"Game Over\nScore: "
+
score
);

location.reload();

}

// ------------------
// MAIN LOOP
// ------------------

function gameLoop(){

    if(!gameRunning)
    return;

    updatePlayer();

    // ------------------
    // MOVE BULLETS
    // ------------------

    for(let b = bullets.length - 1; b >= 0; b--){

        const bullet = bullets[b];

        let y =
        parseFloat(
        bullet.style.top
        );

        y -= 12;

        bullet.style.top =
        y + "px";

        if(y < -30){

            bullet.remove();

            bullets.splice(
            b,
            1
            );

        }

    }

    // ------------------
    // MOVE ENEMIES
    // ------------------

    for(let e = enemies.length - 1; e >= 0; e--){

        const enemy =
        enemies[e];

        let y =
        parseFloat(
        enemy.style.top
        );

        y += enemySpeed;

        enemy.style.top =
        y + "px";

        if(
        y >
        window.innerHeight
        ){

            enemy.remove();

            enemies.splice(
            e,
            1
            );

            lives--;

            updateLives();

            if(
            lives <= 0
            ){

                gameOver();
                return;

            }

        }

    }

    // ------------------
    // BULLET VS ENEMY
    // ------------------

    for(let b = bullets.length - 1; b >= 0; b--){

        const bullet =
        bullets[b];

        const bulletRect =
        bullet.getBoundingClientRect();

        for(let e = enemies.length - 1; e >= 0; e--){

            const enemy =
            enemies[e];

            const enemyRect =
            enemy.getBoundingClientRect();

            if(

                bulletRect.left <
                enemyRect.right &&

                bulletRect.right >
                enemyRect.left &&

                bulletRect.top <
                enemyRect.bottom &&

                bulletRect.bottom >
                enemyRect.top

            ){

                bullet.remove();
                enemy.remove();

                bullets.splice(
                b,
                1
                );

                enemies.splice(
                e,
                1
                );

                score += 10;

                let coins =

                parseInt(
                localStorage.getItem(
                "coins"
                )
                ) || 0;

                coins += 2;

                localStorage.setItem(
                "coins",
                coins
                );

                updateCoins();

                break;
            }

        }

    }

    // ------------------
    // BOSS COLLISION
    // ------------------

    if(
    bossActive &&
    boss
    ){

        const bossRect =
        boss.getBoundingClientRect();

        for(let b = bullets.length - 1; b >= 0; b--){

            const bullet =
            bullets[b];

            const bulletRect =
            bullet.getBoundingClientRect();

            if(

                bulletRect.left <
                bossRect.right &&

                bulletRect.right >
                bossRect.left &&

                bulletRect.top <
                bossRect.bottom &&

                bulletRect.bottom >
                bossRect.top

            ){

                bullet.remove();

                bullets.splice(
                b,
                1
                );

                if(
                !eternalBoss
                ){

                    bossHP -= 5;

                    updateBossBar();

                    if(
                    bossHP <= 0
                    ){

                        boss.remove();

                        boss = null;

                        bossActive = false;

                        bossContainer.style.display =
                        "none";

                        score += 100;

                        let coins =

                        parseInt(
                        localStorage.getItem(
                        "coins"
                        )
                        ) || 0;

                        coins += 50;

                        localStorage.setItem(
                        "coins",
                        coins
                        );

                        updateCoins();

                        alert(
                        "🏆 Boss Defeated!"
                        );

                    }

                }

            }

        }

    }

    // ------------------
    // UPDATE SCORE
    // ------------------

    scoreText.textContent =
    "Score: " + score;

    updateLevel();

    requestAnimationFrame(
    gameLoop
    );

}

scoreText.textContent =
"Score: " + score;

updateLevel();

requestAnimationFrame(
gameLoop
);

updateLives();