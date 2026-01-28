"use strict";

// =======================================================================================
// ==============================  ИГРА КВАДРАТЫ  ========================================
// =======================================================================================
let start = document.querySelector("#start"); //получаем доступ к кнопке <button class="btn" id="start"> 
let game = document.querySelector("#game"); //получаем доступ к игровому полю <div class="game" id="game"> 
let score = 0; //переменная для подсчета количества попаданий по случайному квадрату
let gameSize = game.getBoundingClientRect(); //переменная для передачи в нее методом getBoundingClientRect() координат игрового поля
let maxTop = gameSize.height; //переменная для получения максимальной верхней координаты игрового поля

let time = document.querySelector("#time"); //получаем доступ к <span id="time">
let isGameStarted = false; //создаем переиенную для фиксации начала и окончания игры
 let timeHeader = document.querySelector("#time-header"); //создаем переиенную для подсчета времени игры и получаем доступ к <h1 id="time-header">Время игры: <span id="time">5.0</span></h1>
 let resultHeader = document.querySelector("#result-header"); //создаем переиенную для подсчета количества попаданий за игру и получаем доступ к <h1 id="result-header" class="hide">Ваш результат: <span id="result"></span></h1>
 let result = document.querySelector("#result"); //создаем переиенную для показа количества попаданий за игру и получаем доступ к <span id="result"></span>
 let gameTime = document.querySelector("#game-time"); //создаем переиенную для показа времени игры и получаем доступ к <input type="number" id="game-time" min="5" step="1" value="5">

//========== прослушиватели событий ===========================================
start.addEventListener('click', startGame); //при нажатии кнопки "Старт" запускается функция startGame
game.addEventListener("click", handelBoxClick); //при клике мышкой в пределах игрового поля запускается функция handelBoxClick
gameTime.addEventListener('input', setGameTime); //при изменении значения внутри "input" (поле для установки времени игры запускаем функцию setGameTime)

//========== функция startGame() запускает игру ===========================================
function startGame(){ //создаем функцию startGame() (запускающую игру)
    score = 0; //обнуляем начальное значение количество попаданй при запуске игры повторно
    gameTime.setAttribute('disabled', 'true'); //запрещаем изменение времени в "input" во время игры методом setAttribute('disabled' - делает элемент нередактируемым, 'true')
    setGameTime();
    timeHeader.classList.remove('hide'); //удаляем класс 'hide' и показываем время игры 
    resultHeader.classList.add('hide'); //добавляем класс 'hide' и скрываем результат игры
    isGameStarted = true; //состояние начала игры
    start.classList.add('hide'); //кнопке "Старт" добавляем еще одно имя класса 'hide' что бы не затереть старое имя class="btn" теперь нри нажатии кнопки "Старт" она исчезает
    game.style.background = "#FFF"; //меняем при этом цвет игрового пля на белый


    let interval = setInterval(function(){ //создаем перменную "interval" для обратного отсчета времени игры
        let t = time.textContent; //в переменную "t" передаем с помощью time.textContent текстовое содержание <span id="time">5.0</span> т.е. "0.5" (можно и с помощью time.innerHTML)
        if(t <= 0){ //если время закончилось
            clearInterval(interval); //запускаем функцию обнуления времени игры
            endGame(); ////запускаем функцию остановки игры
        }
        else{
            time.textContent = (t - 0.1).toFixed(1); //если время не закончилось уменьшаем "t" на 1 милисекунду (toFixed(1) в time.textContent оставляет одну цифру после запятой)
        }        
    }, 100); //setInterval(function(){... }, 100) метод который повторяет функцию указаннубю первым аргументом каждые (в данном случае) 100 милисекунд


    renderBox(); //запускаем функцию renderBox() (рисующую квадрат случайного размера)
}

//========== функция setGameTime() для установки времени игры в поле "input" =======================
function setGameTime(){
    let tm = +gameTime.value; //создаем переменную для передачи в нее значения времени игры из поля "input" ("+" нужен для приведения значения времени к числу)
    time.textContent = tm.toFixed(1); //
    timeHeader.classList.remove('hide'); //удаляем класс 'hide' и показываем время игры 
    resultHeader.classList.add('hide');  //добавляем класс 'hide' и скрываем результат игры
}

//========== функция endGame() останавливает игру ===========================================
function endGame(){
    isGameStarted = false; //состояние окончания игры
    result.textContent = score; //передаем в result.textContent количество попаданий по квадрату в течении игры
    gameTime.removeAttribute('disabled'); //разрешаем изменение времени в "input" после окончания игры методом removeAttribute('disabled') удаляем атрибут 'disabled' и поле "input" снова становится редактируемым
    start.classList.remove('hide'); //удаляем из кнопки класс 'hide' и делаем ее видимой
    game.innerHTML = ""; //очищаем игровое поле (убираем квадрат)
    game.style.background = "rgb(155, 232, 251)"; //возвращаем игровому полю первоначальный цвет
    timeHeader.classList.add('hide'); //добавляем класс 'hide' и  скрываем время игры 
    resultHeader.classList.remove('hide'); //удаляем из "resultHeader" класс 'hide' и делаем видимым количество попаданий по квадрату за время игры
}

//========== функция getRandom() формирует случайный размер квадрата ===========================
function getRandom(min, max){ //создаем функцию getRandom() (формирующую случайный размер квадрата )
    return Math.floor(Math.random() * (max - min) + min);
}

//========== функция bgSquare() формирует случайный цвет квадрата ===========================
function bgSquare(){
    return Math.floor(Math.random() * 256);
}

//========== функция renderBox() рисует квадрат случайного размера ===========================
function renderBox(){ //создаем функцию renderBox() (рисующую квадрат случайного размера)
    game.innerHTML = ""; //перед тем как рисовать новый случайный квадрат мы удаляем старый т.е. внурь тега <div class="game"...> (игровое пое) помещаем пустоту
    let box = document.createElement('div'); //создаем переменную квадрат
    let boxSize = getRandom(30, 100); //создаем переменную для формирования случайного размера квадрата и присваиваем ей значение функции getRandom(30, 100) с min = 30px и max = 100px значением размера стороны

    box.style.width = box.style.height = boxSize + "px"; //подставляем в значение высоты и ширины случайный размер стороны квадрата
    box.style.background = `rgb(${bgSquare()}, ${bgSquare()}, ${bgSquare()})`; //меняем цвет квадрата случайным образом с помощью функции bgSquare()
    let maxTop = gameSize.height - boxSize; //эти переменные нужны что бы при формировании случайных координат
    let maxLeft = gameSize.width - boxSize; // квадрат не выходил за пределы игрового поля т.к. координаты считаются от верхнего левого угла квадрата
    box.style.top = getRandom(0, maxTop) + "px"; //залаем случайную вертикальную координату квадрата
    box.style.left = getRandom(0, maxLeft) + "px"; //залаем случайную горизонтальную координату квадрата

    // let gameSize = game.getBoundingClientRect();

    // box.style.background = `rgb(${bgSquare()}, ${bgSquare()}, ${bgSquare()})`;
    box.style.position = "absolute"; //т.к. в style.css у игрового поля .game { position: relative;...} то позиционирование внутреннего квадрата в этом поле будет определяться координатой относительно верхнего левого угла игрового поля при этом у квадрата в style.css свойтсво должно быть{ position: absolut;...}
    box.style.cursor = "pointer"; //что бы когда курсор попадает на квадрат стрелка курсора превращалась в руку
    box.setAttribute('data-box', true); //устанавливаем для переменной "box"(случайный увадрат) пользовательский атрибут "'data-box'" со значением "true" (для того что бы определять попали мы в квадрат курсором при клике или нет)

    game.insertAdjacentElement("afterbegin", box); //в игровое поле "game" методом insertAdjacentElement() добавляем квадрат случайного размера
}

//===== функция handelBoxClick(event) фиксирует попадание курсором по квадрату  и останавливает игру =======
function handelBoxClick(event){ //если время закончилось и isGameStarted = false
    if(!isGameStarted){ //если время закончилось и isGameStarted = false
        return; //выходим из игры
    }
    if(event.target.dataset.box){ //если попали по случайному квадрату то
        score++; //увеличиваем значение score на единицу (количество попаданий курсором по квадрату)
        renderBox(); //и запускаем renderBox() (рисующую новый квадрат случайного размера)
    }
}