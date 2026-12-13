<!DOCTYPE html>
<html lang="uk">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Опитування</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <header>
        <h1>Опитування:Улюблений танк </h1>
    </header>

    <nav>
        <ul>
            <li><a href="jokes.html">Жарти</a></li>
            <li><a href="survey.php">Опитування</a></li>
            <li><a href="animation.html">Полігон (JS)</a></li>
            <li><a href="game.html">8-біт Танчики</a></li>
            <li><a href="index.html" class="active">Головна (Leopard 2)</a></li>
            <li><a href="ww2.html">Друга світова</a></li>
            <li><a href="coldwar.html">Холодна війна</a></li>
            <li><a href="modern.html">Майбутнє (KF51)</a></li>
            <li><a href="evolution.html">Еволюція</a></li>
        </ul>
    </nav>

    <div class="container">
      <h2>Анкета: Підбір ідеального танка</h2>

      <form id="surveyForm" method="POST">
        
        <p>
            <label>Ваше ім'я:</label><br>
            <input type="text" name="username" required>
        </p>

        <p>
            <label>Ваш Email:</label><br>
            <input type="email" name="email" required>
        </p>

        
        <p><strong>1. Що для вас головне в танку?</strong></p>
        <label><input type="radio" name="priority" value="armor" required> Важка броня</label><br>
        <label><input type="radio" name="priority" value="speed"> Висока швидкість</label><br>
        <label><input type="radio" name="priority" value="balance"> Баланс характеристик</label><br>

        
        <p><strong>2. Який калібр гармати обираєте?</strong></p>
        <label><input type="radio" name="gun" value="heavy" required> Крупнокаліберна (152 мм+)</label><br>
        <label><input type="radio" name="gun" value="standard"> Стандарт (120-122 мм)</label><br>
        <label><input type="radio" name="gun" value="rapid"> Швидкострільна (до 90 мм)</label><br>

        
        <p><strong>3. Який тип танку вам більше до вподоби?</strong></p>
        <label><input type="radio" name="type" value="light" required> Легкі танки(для розвідки, броні майже немає)</label><br>
        <label><input type="radio" name="type" value="medium"> Середні танки(баланс шкидкості і броні)</label><br>
        <label><input type="radio" name="type" value="heavy"> Важкі танки(танки для прориву зазвичай з товстим слоем броні)</label><br>
        <label><input type="radio" name="type" value="MBT"> Основні бойові танки(ОБТ, сучасні, об'єднання з усіх класів танків в один)</label><br>
        <label><input type="radio" name="type" value="TD"> Проти танкові(зазвичай без башні та з крупним калібром, для знищення танків з засади)</label><br>





        <br>
        <button type="submit" class="btn">Отримати рекомендацію</button>
       </form>

       <div id="resultBox"></div>
       <script>
        document.getElementById("surveyForm").addEventListener("submit", function (e) {
            // 1. Скасовуємо стандартне перезавантаження сторінки
            e.preventDefault();

            // 2. Автоматично збираємо всі поля форми (ім'я, email, радіокнопки)
            let formData = new FormData(this);

            // 3. Створюємо AJAX-запит методом POST
            let xhttp = new XMLHttpRequest();
            xhttp.open("POST", "process_survey.php", true);

            xhttp.onreadystatechange = function () {
                if (this.readyState == 4 && this.status == 200) {
                    // Вставляємо відповідь сервера у блок результату без перезавантаження
                    document.getElementById("resultBox").innerHTML = this.responseText;
                }
            };

            // 4. Відправляємо зібрані дані на сервер
            xhttp.send(formData);
         });
        </script>
     </div>