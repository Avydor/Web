// Отримуємо посилання на HTML-елементи за їхніми ID
const tank = document.getElementById("tank");
const shell = document.getElementById("shell");
const target = document.getElementById("target");
const field = document.getElementById("field");
const statusText = document.getElementById("statusText");

// Змінні стану анімації
let tankX = 20;           // Поточна координата X танка
let speed = 2;            // Швидкість руху (пікселів за кадр)
let direction = 1;        // Напрямок: 1 (вправо), -1 (вліво)
let moveTimer = null;     // Змінна для зберігання таймера руху
let isShooting = false;   // Чи летить зараз снаряд

// Функція одного кроку руху танка
function moveTank() {
    const maxRight = field.clientWidth - 180; // Межа перед мішенню

    tankX += speed * direction;

    // Якщо доїхали до краю — розвертаємо напрямок руху
    if (tankX >= maxRight) {
        direction = -1;
    } else if (tankX <= 20) {
        direction = 1;
    }

    // Змінюємо CSS-властивість left для переміщення блоку
    tank.style.left = tankX + "px";
}

// 1. Кнопка "Старт"
document.getElementById("btnStart").addEventListener("click", function () {
    if (moveTimer === null) {
        // Запускаємо функцію moveTank кожні 20 мілісекунд (50 кадрів/сек)
        moveTimer = setInterval(moveTank, 20);
        statusText.innerHTML = "<strong>Статус:</strong> Танк рухається по полігону.";
    }
});

// 2. Кнопка "Пауза"
document.getElementById("btnStop").addEventListener("click", function () {
    clearInterval(moveTimer);
    moveTimer = null;
    statusText.innerHTML = "<strong>Статус:</strong> Рух зупинено.";
});

// 3. Кнопка "Швидкість"
document.getElementById("btnSpeed").addEventListener("click", function () {
    if (speed === 2) {
        speed = 5;
        this.textContent = "⚡ Швидкість: 2x";
    } else {
        speed = 2;
        this.textContent = "⚡ Швидкість: 1x";
    }
});

// 4. Кнопка "Постріл"
document.getElementById("btnFire").addEventListener("click", function () {
    if (isShooting) return; // Не стріляємо, поки попередній снаряд у повітрі

    isShooting = true;
    let shellX = tankX + 105; // Старт снаряда від дула гармати
    shell.style.left = shellX + "px";
    shell.style.display = "block";
    statusText.innerHTML = "<strong>Статус:</strong> Постріл! Снаряд летить...";

    const shellTimer = setInterval(function () {
        shellX += 12;
        shell.style.left = shellX + "px";

        // Перевірка влучання в мішень
        const targetX = field.clientWidth - 64;
        if (shellX >= targetX) {
            clearInterval(shellTimer);
            shell.style.display = "none";
            isShooting = false;

            // Миттєва реакція мішені (зміна кольору на 300 мс)
            target.style.backgroundColor = "#ffae00";
            statusText.innerHTML = "<strong>Статус:</strong> Є влучання в мішень!";
            setTimeout(function () {
                target.style.backgroundColor = "#a83232";
            }, 300);
        }
    }, 20);
});

// 5. Кнопка "Скинути"
document.getElementById("btnReset").addEventListener("click", function () {
    clearInterval(moveTimer);
    moveTimer = null;
    tankX = 20;
    direction = 1;
    speed = 2;
    tank.style.left = tankX + "px";
    document.getElementById("btnSpeed").textContent = "⚡ Швидкість: 1x";
    statusText.innerHTML = "<strong>Статус:</strong> Позицію скинуто.";
});