// Get a reference to the canvas DOM element
let canvas = document.getElementById('GameZone');
let context = canvas.getContext('2d');

// Player Constants
const startingX = canvas.width / 2, startingY = canvas.height - 60, shipLength = 50, playerSpeed = 5;

// Flags to track which keys are pressed
let up = false, down = false, left = false, right = false, space = false;

// Track the user's score
let score = 0;

// The delay between enemies (in milliseconds)
let timeBetweenEnemies = 5 * 1000;

// An array for enemies (in case there are more than one)
let enemies = [];

// An array for bullets
let bullets = [];

// Add an enemy object to the array
const enemyBaseSpeed = 2;

// The player ship the user controls
let ship = {
    x: startingX,
    y: startingY,
    l: shipLength,
    s: playerSpeed,
    draw: function() {
        context.fillStyle = '#FF0000';
        context.fillRect(this.x, this.y, this.l, this.l);
        context.fillStyle = '#000000';
        context.fillRect(this.x + this.l / 2 - 2.5, this.y, 5, 10);
    }
};

// Create a function to create an enemy and add it to the enemy list
function makeEnemy() {
    let enemy = {
        x: canvas.width,
        y: Math.random() * (canvas.height - 20) + 10,
        size: Math.random() * 20 + 10,
        speed: Math.random() * 2 + enemyBaseSpeed,
        draw: function() {
            context.fillStyle = '#00FF00';
            context.fillRect(this.x, this.y, this.size, this.size);
        }
    };
    enemies.push(enemy);

    // Schedule the next enemy to be created
    setTimeout(makeEnemy, timeBetweenEnemies);
}

// Create a function to check to see if A is in between B and C
function isWithin(a, b, c) {
    return a >= b && a <= c;
}

// Using isWithin, check to see if two objects are colliding
function isColliding(a, b) {
    return (
        isWithin(a.x, b.x, b.x + b.size) &&
        isWithin(a.y, b.y, b.y + b.size) ||
        isWithin(b.x, a.x, a.x + a.l) &&
        isWithin(b.y, a.y, a.y + a.l)
    );
}

// Show the game menu and instructions
function menu() {
    erase();
    context.fillStyle = '#000000';
    context.font = '36px Arial';
    context.textAlign = 'center';
    context.fillText('Click to Start', canvas.width / 2, canvas.height / 2);

    canvas.addEventListener('click', startGame);
}

// This code happens when the game starts
function startGame() {
    // Kick off the draw loop
    draw();
    // Start spawning enemies
    makeEnemy();
    // Stop listening for click events
    canvas.removeEventListener('click', startGame);
}

// Show the end game screen
function endGame() {
    // Show the final score
    erase();
    context.fillStyle = '#000000';
    context.font = '24px Arial';
    context.textAlign = 'center';
    context.fillText('Game Over. Final Score: ' + score, canvas.width / 2, canvas.height / 2);
}

// Create the listener for keydown events
document.addEventListener('keydown', function(event) {
    if (event.keyCode === 38) up = true; // UP
    if (event.keyCode === 40) down = true; // DOWN
    if (event.keyCode === 37) left = true; // LEFT
    if (event.keyCode === 39) right = true; // RIGHT
    if (event.keyCode === 32) space = true; // SPACE
});

// Listen for keyup events
document.addEventListener('keyup', function(event) {
    if (event.keyCode === 38) up = false; // UP
    if (event.keyCode === 40) down = false; // DOWN
    if (event.keyCode === 37) left = false; // LEFT
    if (event.keyCode === 39) right = false; // RIGHT
    if (event.keyCode === 32) space = false; // SPACE
});

// Clear the canvas
function erase() {
    context.fillStyle = '#FFFFFF';
    context.fillRect(0, 0, canvas.width, canvas.height);
}

// Create a function to activate when the ship shoots
function shoot() {
    if (space) {
        let bullet = {
            x: ship.x + ship.l / 2 - 2.5,
            y: ship.y,
            size: 5,
            speed: 10,
            draw: function() {
                context.fillStyle = '#000000';
                context.fillRect(this.x, this.y, this.size, this.size);
            }
        };
        bullets.push(bullet);
    }
}

// The main draw loop
function draw() {
    erase();
    let gameOver = false;

    // Draw and move the enemies
    for (let i = 0; i < enemies.length; i++) {
        let enemy = enemies[i];
        enemy.x -= enemy.speed;
        enemy.draw();

        // Check for collision with the ship
        if (isColliding(ship, enemy)) {
            gameOver = true;
        }

        // Remove off-screen enemies
        if (enemy.x < 0) {
            enemies.splice(i, 1);
            i--;
        }
    }

    // Move the ship
    if (up && ship.y > 0) ship.y -= ship.s;
    if (down && ship.y < canvas.height - ship.l) ship.y += ship.s;
    if (left && ship.x > 0) ship.x -= ship.s;
    if (right && ship.x < canvas.width - ship.l) ship.x += ship.s;

    // Shoot
    shoot();

    // Draw and move bullets
    for (let i = 0; i < bullets.length; i++) {
        let bullet = bullets[i];
        bullet.y -= bullet.speed;
        bullet.draw();

        // Check for collision with enemies
        for (let j = 0; j < enemies.length; j++) {
            let enemy = enemies[j];
            if (isColliding(bullet, enemy)) {
                enemies.splice(j, 1);
                bullets.splice(i, 1);
                i--;
                score++;
                break;
            }
        }

        // Remove off-screen bullets
        if (bullet.y < 0) {
            bullets.splice(i, 1);
            i--;
        }
    }

    // Draw the player ship
    ship.draw();

    // Draw the score
    context.fillStyle = '#000000';
    context.font = '16px Arial';
    context.fillText('Score: ' + score, 20, 40);


    // End or continue the game
    if (gameOver) {
        endGame();
    } else {
        window.requestAnimationFrame(draw);
    }
}

// Start the game
menu();
canvas.focus();