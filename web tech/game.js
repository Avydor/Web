const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d"); // Інструмент для малювання 2D-графіки
const scoreEl = document.getElementById("score");
const statusEl = document.getElementById("gameStatus");

const TILE = 32; // Розмір однієї клітинки (32x32 пікселі)
const GRID = 13; // Поле 13x13 клітинок

// Карта рівня: 0 - порожньо, 1 - цегла, 2 - штаб (база)
const initialMap = [
    [0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,1,0,1,0,1,0,1,0,1,0,1,0],
    [0,1,0,1,0,1,0,1,0,1,0,1,0],
    [0,1,0,1,0,0,0,0,0,1,0,1,0],
    [0,0,0,0,0,1,0,1,0,0,0,0,0],
    [1,1,0,1,1,0,0,0,1,1,0,1,1],
    [0,0,0,0,0,0,1,0,0,0,0,0,0],
    [0,1,0,1,0,1,1,1,0,1,0,1,0],
    [0,1,0,1,0,0,0,0,0,1,0,1,0],
    [0,1,0,0,0,1,0,1,0,0,0,1,0],
    [0,0,0,0,0,1,1,1,0,0,0,0,0],
    [0,0,0,0,0,1,2,1,0,0,0,0,0],
    [0,0,0,0,0,1,1,1,0,0,0,0,0]
];

let map, player, enemies, bullets, score, gameOver;

// Скидання та старт гри
function initGame() {
    // Глибока копія карти, щоб зруйнована цегла відновлювалась при рестарті
    map = initialMap.map(row => [...row]);
    player = { x: 4 * TILE, y: 12 * TILE, dir: "UP", color: "#e5b53a" };
    enemies = [
        { x: 0, y: 0, dir: "DOWN", color: "#c93b3b", moveTick: 0 },
        { x: 6 * TILE, y: 0, dir: "DOWN", color: "#c93b3b", moveTick: 0 },
        { x: 12 * TILE, y: 0, dir: "DOWN", color: "#c93b3b", moveTick: 0 }
    ];
    bullets = [];
    score = 0;
    gameOver = false;
    scoreEl.textContent = score;
    statusEl.textContent = "Бій триває";
}

// Малювання 8-бітного танка на canvas
function drawTank(t) {
    ctx.fillStyle = t.color;
    // Корпус танка
    ctx.fillRect(t.x + 4, t.y + 4, 24, 24);

    // Дуло гармати залежно від напрямку
    ctx.fillStyle = "#ffffff";
    if (t.dir === "UP")    ctx.fillRect(t.x + 14, t.y, 4, 14);
    if (t.dir === "DOWN")  ctx.fillRect(t.x + 14, t.y + 18, 4, 14);
    if (t.dir === "LEFT")  ctx.fillRect(t.x, t.y + 14, 14, 4);
    if (t.dir === "RIGHT") ctx.fillRect(t.x + 18, t.y + 14, 14, 4);
}

// Перевірка, чи можна танку заїхати в координати (nx, ny)
function canMove(nx, ny) {
    if (nx < 0 || ny < 0 || nx > canvas.width - TILE || ny > canvas.height - TILE) {
        return false; // Вихід за межі екрана
    }
    // Перевіряємо 4 кути танка на зіткнення зі стінами
    const corners = [
        [nx + 2, ny + 2],
        [nx + TILE - 3, ny + 2],
        [nx + 2, ny + TILE - 3],
        [nx + TILE - 3, ny + TILE - 3]
    ];
    for (let [cx, cy] of corners) {
        const col = Math.floor(cx / TILE);
        const row = Math.floor(cy / TILE);
        if (map[row][col] !== 0) return false;
    }
    return true;
}

// Створення пострілу
function shoot(tank, isPlayer) {
    bullets.push({
        x: tank.x + 14,
        y: tank.y + 14,
        dir: tank.dir,
        isPlayer: isPlayer
    });
}

// Керування з клавіатури
document.addEventListener("keydown", function (e) {
    if (gameOver) return;
    const step = 8; // Крок руху гравця

    if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
        player.dir = "UP";
        if (canMove(player.x, player.y - step)) player.y -= step;
    } else if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
        player.dir = "DOWN";
        if (canMove(player.x, player.y + step)) player.y += step;
    } else if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        player.dir = "LEFT";
        if (canMove(player.x - step, player.y)) player.x -= step;
    } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        player.dir = "RIGHT";
        if (canMove(player.x + step, player.y)) player.x += step;
    } else if (e.code === "Space") {
        e.preventDefault(); // Щоб сторінка не горталася вниз від пробілу
        shoot(player, true);
    }
});

// Оновлення логіки гри (рух ботів та куль)
function update() {
    if (gameOver) return;

    // 1. Рух ворожих танків
    const dirs = ["UP", "DOWN", "LEFT", "RIGHT"];
    enemies.forEach(enemy => {
        enemy.moveTick++;
        // Раз на 30 кадрів бот може змінити напрямок і вистрілити
        if (enemy.moveTick % 30 === 0) {
            enemy.dir = dirs[Math.floor(Math.random() * 4)];
            shoot(enemy, false);
        }
        let nx = enemy.x, ny = enemy.y;
        if (enemy.dir === "UP") ny -= 2;
        if (enemy.dir === "DOWN") ny += 2;
        if (enemy.dir === "LEFT") nx -= 2;
        if (enemy.dir === "RIGHT") nx += 2;

        if (canMove(nx, ny)) {
            enemy.x = nx;
            enemy.y = ny;
        } else {
            enemy.dir = dirs[Math.floor(Math.random() * 4)];
        }
    });

    // 2. Політ снарядів і перевірка влучань
    for (let i = bullets.length - 1; i >= 0; i--) {
        let b = bullets[i];
        if (b.dir === "UP") b.y -= 6;
        if (b.dir === "DOWN") b.y += 6;
        if (b.dir === "LEFT") b.x -= 6;
        if (b.dir === "RIGHT") b.x += 6;

        // Виліт за межі поля
        if (b.x < 0 || b.y < 0 || b.x >= canvas.width || b.y >= canvas.height) {
            bullets.splice(i, 1);
            continue;
        }

        // Влучання в цеглу або штаб
        const col = Math.floor(b.x / TILE);
        const row = Math.floor(b.y / TILE);
        if (map[row][col] === 1) {
            map[row][col] = 0; // Руйнуємо цеглу
            bullets.splice(i, 1);
            continue;
        } else if (map[row][col] === 2) {
            map[row][col] = 0;
            gameOver = true;
            statusEl.textContent = "ПОРАЗКА! Штаб знищено!";
            bullets.splice(i, 1);
            continue;
        }

        // Влучання кулі гравця у ворога
        if (b.isPlayer) {
            for (let j = enemies.length - 1; j >= 0; j--) {
                let en = enemies[j];
                if (b.x > en.x && b.x < en.x + TILE && b.y > en.y && b.y < en.y + TILE) {
                    enemies.splice(j, 1);
                    bullets.splice(i, 1);
                    score += 100;
                    scoreEl.textContent = score;
                    // Спавнимо нового ворога зверху
                    enemies.push({ x: 6 * TILE, y: 0, dir: "DOWN", color: "#c93b3b", moveTick: 0 });
                    break;
                }
            }
        } else {
            // Влучання кулі ворога в гравця
            if (b.x > player.x && b.x < player.x + TILE && b.y > player.y && b.y < player.y + TILE) {
                gameOver = true;
                statusEl.textContent = "ПОРАЗКА! Ваш танк підбито!";
            }
        }
    }
}

// Відмальовка всього кадру
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Малюємо карту (цеглу та штаб)
    for (let r = 0; r < GRID; r++) {
        for (let c = 0; c < GRID; c++) {
            if (map[r][c] === 1) {
                ctx.fillStyle = "#9e472a"; // Колір цегли
                ctx.fillRect(c * TILE + 1, r * TILE + 1, TILE - 2, TILE - 2);
            } else if (map[r][c] === 2) {
                ctx.fillStyle = "#3ba3c9"; // Штаб
                ctx.fillRect(c * TILE + 2, r * TILE + 2, TILE - 4, TILE - 4);
            }
        }
    }

    drawTank(player);
    enemies.forEach(drawTank);

    // Малюємо снаряди
    ctx.fillStyle = "#ffae00";
    bullets.forEach(b => ctx.fillRect(b.x, b.y, 4, 4));
}

// Головний ігровий цикл (30 кадрів на секунду)
initGame();
setInterval(function () {
    update();
    draw();
}, 33);

document.getElementById("restartGame").addEventListener("click", initGame);