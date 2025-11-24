console.log('Happy developing ✨')

const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let ballRadius = 10;
let x = canvas.width / 2;
let y = canvas.height / 2;
let dx = 2;
let dy = 2;

let paddleWidth = 100;
let paddleHeight = 12;
let paddleX = (canvas.width - paddleWidth) / 2;
const paddleY = canvas.height - paddleHeight - 5;
const paddleSpeed = 7;

let rightPressed = false;
let leftPressed = false;

document.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') rightPressed = true;
    else if (e.key === 'ArrowLeft') leftPressed = true;
});

document.addEventListener('keyup', e => {
    if (e.key === 'ArrowRight') rightPressed = false;
    else if (e.key === 'ArrowLeft') leftPressed = false;
});

const colors = ["red", "blue", "green", "purple", "orange", "pink", "yellow"];
let currentColorIndex = 0;

let score = 0;
let highScore = localStorage.getItem("highScore") || 0;
let startTime = Date.now();
let time = 0;
let isGameOver = false;

function drawBall() {
    ctx.beginPath();
    ctx.arc(x, y, ballRadius, 0, 2 * Math.PI);
    ctx.fillStyle = colors[currentColorIndex];
    ctx.fill();
    ctx.closePath();
}

function drawPaddle() {
    ctx.fillStyle = "blue";
    ctx.fillRect(paddleX, paddleY, paddleWidth, paddleHeight);
}

function drawScore() {
    ctx.font = "16px Arial";
    ctx.fillStyle = "black";
    ctx.fillText("Score: " + Math.floor(score), 10, 20);
}

function drawTime() {
    time = Math.floor((Date.now() - startTime) / 1000);
    ctx.font = "16px Arial";
    ctx.fillStyle = "black";
    ctx.fillText("Time: " + time + "s", 10, 40);
}

function drawHighScore() {
    ctx.font = "16px Arial";
    ctx.fillStyle = "black";
    ctx.fillText("High Score: " + highScore, 10, 60);
}

function draw() {
    if (isGameOver) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBall();
    drawPaddle();
    drawScore();
    drawTime();
    drawHighScore();


    x += dx;
    y += dy;


    if (x + ballRadius > canvas.width || x - ballRadius < 0) dx = -dx;
    if (y - ballRadius < 0) dy = -dy;


    if (y + ballRadius > paddleY && x > paddleX && x < paddleX + paddleWidth) {
        dy = -dy;
        score += 10;
        currentColorIndex = (currentColorIndex + 1) % colors.length;
    }


    if (y + ballRadius > canvas.height) {
        isGameOver = true;
        if (score > highScore) {
            highScore = Math.floor(score);
            localStorage.setItem("highScore", highScore);
            // alert("🎉 KỶ LỤC MỚI: " + highScore + " điểm!");
            Swal.fire({
                title: 'KỶ LỤC MỚI!',
                text: highScore + " điểm!",
                icon: 'success',
                confirmButtonText: 'Chơi lại'
            }).then((result) => {
                if (result.isConfirmed) {
                    document.location.reload();
                }
            });
        } else {
            // alert("Game over! Điểm của bạn: " + Math.floor(score));
            Swal.fire({
                text: 'Game over! Điểm của bạn: ' + Math.floor(score),
                icon: 'error',
                confirmButtonText: 'Chơi lại'
            }).then((result) => {
                if (result.isConfirmed) {
                    document.location.reload();
                }
            });
        }

    }


    if (rightPressed && paddleX + paddleWidth < canvas.width) paddleX += paddleSpeed;
    if (leftPressed && paddleX > 0) paddleX -= paddleSpeed;

    requestAnimationFrame(draw);
}

draw();
