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

      <form method="POST">
        <!-- 1. Имя и Email -->
        <p>
            <label>Ваше ім'я:</label><br>
            <input type="text" name="username" required>
        </p>

        <p>
            <label>Ваш Email:</label><br>
            <input type="email" name="email" required>
        </p>

        <!-- 2. Вопрос с радиокнопками (одинаковый name="priority" объединяет их в одну группу) -->
        <p><strong>1. Що для вас головне в танку?</strong></p>
        <label><input type="radio" name="priority" value="armor" required> Важка броня</label><br>
        <label><input type="radio" name="priority" value="speed"> Висока швидкість</label><br>
        <label><input type="radio" name="priority" value="balance"> Баланс характеристик</label><br>

        <!-- 3. Второй вопрос -->
        <p><strong>2. Який калібр гармати обираєте?</strong></p>
        <label><input type="radio" name="gun" value="heavy" required> Крупнокаліберна (152 мм+)</label><br>
        <label><input type="radio" name="gun" value="standard"> Стандарт (120-122 мм)</label><br>
        <label><input type="radio" name="gun" value="rapid"> Швидкострільна (до 90 мм)</label><br>

        <!-- Сюда добавишь еще 1-3 вопроса по желанию -->
        <p><strong>3. Який тип танку вам більше до вподоби?</strong></p>
        <label><input type="radio" name="type" value="light" required> Легкі танки(для розвідки, броні майже немає)</label><br>
        <label><input type="radio" name="type" value="medium"> Середні танки(баланс шкидкості і броні)</label><br>
        <label><input type="radio" name="type" value="heavy"> Важкі танки(танки для прориву зазвичай з товстим слоем броні)</label><br>
        <label><input type="radio" name="type" value="MBT"> Основні бойові танки(ОБТ, сучасні, об'єднання з усіх класів танків в один)</label><br>
        <label><input type="radio" name="type" value="TD"> Проти танкові(зазвичай без башні та з крупним калібром, для знищення танків з засади)</label><br>





        <br>
        <button type="submit" class="btn">Отримати рекомендацію</button>
       </form>

       <?php
        // 1. Проверяем, что пользователь нажал кнопку отправки (метод POST)
        if ($_SERVER["REQUEST_METHOD"] == "POST") {

        // 2. Забираем данные из формы в обычные переменные
         $name = $_POST["username"]; // проверь, что в input стоит name="username"
         $email = $_POST["email"];
         $priority = $_POST["priority"];
         $gun = $_POST["gun"];
         $type = $_POST["tank_type"];

         // 3. Получаем дату и время (один формат для имени файла без ":", второй — для экрана)
         $fileTime = date("Y-m-d_H-i-s");
         $displayTime = date("d.m.Y H:i:s");

         // 4. Создаём папку survey, если её ещё нет
        if (!is_dir("survey")) {
           mkdir("survey");
          }
  
         // 5. Собираем текст для записи в файл (перенос строки \n в двойных кавычках)
          $text = "Дата заповнення: " . $displayTime . "\n";
          $text .= "Ім'я: " . $name . "\n";
          $text .= "Email: " . $email . "\n";
          $text .= "Пріоритет: " . $priority . "\n";
          $text .= "Калібр: " . $gun . "\n";
          $text .= "Тип танка: " . $type . "\n";

         // Записываем файл (например: survey/response_2026-12-10_16-20-00.txt)
       file_put_contents("survey/response_" . $fileTime . ".txt", $text);

        // 6. А ТЕПЕРЬ ТВОЯ ЛОГИКА ПОДБОРА КАРТИНКИ:
        // Задаём значения по умолчанию (на случай, если не сработает ни один if)
        $tankTitle = "Leopard 2A7+";
        $tankImage = "leopard2.jpg";

              // Приводим ответы из формы к нижнему регистру для надежности
       $priority = strtolower($_POST["priority"]);
       $gun      = strtolower($_POST["gun"]);
       $type     = strtolower($_POST["type"]); // проверь, что в HTML у 3-го вопроса name="tank_type"

// 1. Заводим счетчик очков для каждого из 6 танков
       $scores = [
          "tiger"       => 0,
          "leopard1"    => 0,
          "panther"     => 0,
          "leopard2"    => 0,
          "kf51"        => 0,
          "jagdpanther" => 0
       ];

// 2. Вопрос 1: Приоритет (+2 балла)
      if ($priority == "armor") {
        $scores["tiger"] += 2;
        $scores["leopard2"] += 1;
      } elseif ($priority == "speed") {
        $scores["leopard1"] += 2;
      } elseif ($priority == "balance") {
        $scores["panther"] += 2;
        $scores["leopard2"] += 1;
      }

// 3. Вопрос 2: Калибр орудия (+2 балла)
      if ($gun == "heavy") {
        $scores["jagdpanther"] += 2;
        $scores["kf51"] += 2;
      } elseif ($gun == "standard") {
        $scores["leopard2"] += 2;
        $scores["panther"] += 1;
      } elseif ($gun == "rapid") {
        $scores["leopard1"] += 2;
      }

// 4. Вопрос 3: Тип танка (дает решающий перевес +5 баллов)
      if ($type == "mbt") {
        $scores["leopard2"] += 5;
        $scores["kf51"] += 4; // если выбрать MBT + heavy калибр, победит KF51!
      } elseif ($type == "heavy") {
        $scores["tiger"] += 5;
      } elseif ($type == "light") {
        $scores["leopard1"] += 5;
      } elseif ($type == "medium") {
        $scores["panther"] += 5;
      } elseif ($type == "td" || $type == "TD") {
        $scores["jagdpanther"] += 5;
      }

// 5. Находим ключ (имя танка) с максимальным количеством баллов
      $winner = array_keys($scores, max($scores))[0];

// 6. Подставляем название и картинку победителя
      $tanksData = [
        "tiger"       => ["title" => "Pz.Kpfw. VI Tiger",     "img" => "tiger.jpg"],
        "leopard1"    => ["title" => "Leopard 1",             "img" => "leopard1.jpg"],
        "panther"     => ["title" => "Panther (Pz.Kpfw. V)",  "img" => "panther.jpg"],
        "leopard2"    => ["title" => "Leopard 2A7+",          "img" => "leopard2.jpg"],
        "kf51"        => ["title" => "KF51 Panther (130-мм)", "img" => "kf51.jpg"],
        "jagdpanther" => ["title" => "Jagdpanther",           "img" => "Jagdpanther.jfif"]
      ];

      $tankTitle = $tanksData[$winner]["title"];
      $tankImage = $tanksData[$winner]["img"];
     }
    // 7. Выводим результат на страницу через echo
    echo "<hr style='margin: 20px 0;'>";
    echo "<p><strong>Дякуємо, " . $name . "!</strong> Анкету збережено о " . $displayTime . ".</p>";
    echo "<div class='card' style='max-width: 450px; margin-top: 15px;'>";
    echo "<h3>Рекомендований танк: " . $tankTitle . "</h3>";
    echo "<img src='" . $tankImage . "' alt='" . $tankTitle . "'>";
    echo "</div>";

?>
     </div>