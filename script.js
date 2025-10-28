const board = document.getElementById('board');
const scoreBoard = document.getElementById('scoreBoard');
const startButton = document.getElementById('startButton');
const gameOverSign = document.getElementById('gameOver');
const boardSize = 20; 
const gameSpeed = 105;
const reStartButton = document.getElementById('reStartButton');
let initialScore = document.getElementById('initialScore');

let startContainer = document.getElementById('inicioDiv');

const squareTypes = {
    emptySquare: 0,
    snakeSquare: 1,
    foodSquare: 2
};

let snake;
let score;
let direction;
let boardSquares;
let emptySquares;
let moveInterval;

const rotationDegrees = {
  ArrowDown: '0deg',
  ArrowLeft: '90deg',
  ArrowUp: '180deg',
  ArrowRight: '270deg'
};



const drawSquare = ([row, col], type) => {
    boardSquares[row][col] = squareTypes[type];
    const squareElement = document.getElementById(`${row}-${col}`);
    squareElement.setAttribute('class', `square ${type} `);

    if(type === 'emptySquare'){
        emptySquares.push([row, col]);
    } else {
        const index = emptySquares.findIndex(s => s[0] === row && s[1] === col);
        if(index !== -1) emptySquares.splice(index, 1);
    }
}


const addFood = () => {
    score++;
    updateScore();
    createRandomFood();
}


let prevSnake = [];

const drawSnake = () => {

  prevSnake.forEach(([r, c]) => {
    const el = document.getElementById(`${r}-${c}`);
    el.className = 'square emptySquare';
    el.style.backgroundImage = '';
    el.style.transform = '';
  });

 
  snake.forEach(([row, col], index) => {
    drawSquare([row, col], 'snakeSquare');
    const el = document.getElementById(`${row}-${col}`);
    if (index === 0) {
      el.classList.add('tail');
      el.style.backgroundImage = "url('tail.png')";
    } else if (index === snake.length - 1) {
      el.classList.add('head');
      el.style.backgroundImage = "url('head.png')";
      el.style.transform = `rotate(${rotationDegrees[direction]})`;
    }
  });

 
  prevSnake = [...snake];
};



const moveSnake = () => {
    const head = snake[snake.length - 1];
    let [row, col] = head;

    switch(direction) {
        case 'ArrowUp': row--; break;
        case 'ArrowDown': row++; break;
        case 'ArrowLeft': col--; break;
        case 'ArrowRight': col++; break;
    }

   
    if (
        row < 0 || row >= boardSize || 
        col < 0 || col >= boardSize || 
        snake.some(s => s[0] === row && s[1] === col)
    ) {
        gameOver();
        return;
    }

    const newSquare = [row, col];
    snake.push(newSquare);

    if(boardSquares[row][col] === squareTypes.foodSquare){
        addFood();
    } else {
        const emptySquare = snake.shift();
        drawSquare(emptySquare, 'emptySquare');
    }

    drawSnake();
    canChangeDirection = true;

}


const gameOver = () => {
    gameOverSign.style.display = 'flex';
    board.style.filter = 'brightness(0.3)'
    initialScore.style.display ='none';
    clearInterval(moveInterval);
    startButton.disabled = false;
}


const startGame = () => {
    clearInterval(moveInterval);
    setGame();
    initialScore.style.display ='block';
    startContainer.style.display = 'none'
    gameOverSign.style.display = 'none';
    board.style.filter = 'brightness(1)'
    startButton.disabled = true;
    drawSnake();
    updateScore();
    createRandomFood();
    document.addEventListener('keydown', directionEvent);
    moveInterval = setInterval(moveSnake, gameSpeed);
}

startButton.addEventListener('click', startGame);
reStartButton.addEventListener('click', startGame);


const setGame = () => {
    snake = [[0,0], [0,1], [0,2], [0,3]];
    score = snake.length;
    direction = 'ArrowRight';
    boardSquares = Array.from(Array(boardSize), () => new Array(boardSize).fill(squareTypes.emptySquare));
    board.innerHTML = '';
    emptySquares = [];
    createBoard();
}


const setDirection = newDirection => direction = newDirection;

let canChangeDirection = true;

const directionEvent = key => {
    if (!canChangeDirection) return;

    switch (key.code) {
        case 'ArrowUp':
            if (direction !== 'ArrowDown') setDirection('ArrowUp');
            break;
        case 'ArrowDown':
            if (direction !== 'ArrowUp') setDirection('ArrowDown');
            break;
        case 'ArrowLeft':
            if (direction !== 'ArrowRight') setDirection('ArrowLeft');
            break;
        case 'ArrowRight':
            if (direction !== 'ArrowLeft') setDirection('ArrowRight');
            break;
    }

    canChangeDirection = false; 
};



const createRandomFood = () => {
    const randomIndex = Math.floor(Math.random() * emptySquares.length);
    const [row, col] = emptySquares[randomIndex];
    drawSquare([row, col], 'foodSquare');
}


const updateScore = () => {
    scoreBoard.innerText = `Your score: ${score}`;
    initialScore.innerText =`Score: ${score}  -  press "enter"" to restart`;
}


const createBoard = () => {
    for(let row = 0; row < boardSize; row++){
        for(let col = 0; col < boardSize; col++){
            const squareElement = document.createElement('div');
            squareElement.setAttribute('class', 'square emptySquare');
            squareElement.setAttribute('id', `${row}-${col}`);
            board.appendChild(squareElement);
            emptySquares.push([row, col]);
        }
    }
}


document.addEventListener('keydown', (evento) => {
    if(evento.key === 'Enter'){
        startGame();
    }
})
