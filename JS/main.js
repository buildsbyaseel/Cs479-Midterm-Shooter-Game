// Get a reference to the canvas DOM element
let canvas = document.getElementById('GameZone');
let context = canvas.getContext('2d');

// Player Constants
const startingX = 50, startingY = 50, shipLength = 50, playerSpeed = 5;

// Flags to tracked which keys are pressed
let up = false, down = false, space = false;

// Track the user's score
let score = 0;

// The delay between enemies (in milliseconds)
let timeBetweenEnemies = 5 * 1000;

// ID to track the spawn timeout
let timeoutId = null;

// An array for enemies (in case there are more than one)
let enemies = [];

// Add an enemy object to the array
const enemyBaseSpeed = 2;

// The player ship the user controls
let ship = {
    x: startingX,
    y: startingY,
    l: shipLength,
    s: playerSpeed,
    draw: function() {
      // Using the context.fillRect and other shape drawing functions, draw the ship. You should have a basic ship shape, and a cannon, to show where bullets should appear from.
        context.fillStyle = '#FF0000';
    }
  };

  // Create a function to create an enemy and add it to the enemy list. This should be a square that is smaller than the player ship with a random size and speed.
function makeEnemy() {
    return ;
}

// Create a function to check to see if A is inbetween B and C. Should return true or false;
function isWithin(a, b, c) {
    return ;
}

// Using isWithin, check to see if two objects are colliding. think about checking the x and the y value.
function isColliding(a, b) {
    return ;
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

// This codes happens when the game starts.
function startGame() {
    // Kick off the draw loop
    draw();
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

// create the listener for keydown events. Use KeyCodes to perform the actions. You need an keydown for:
// UP, DOWN, SHOOT 
canvas.addEventListener('keydown', function(event) {
  
});

// Listen for keyup events. 
// This is for any event you want to perform something when an key is lifted up, like to stop moving up or down when you stop pressing the relevant button.
canvas.addEventListener('keyup', function(event) {

});

// Clear the canvas
function erase() {
  context.fillStyle = '#FFFFFF';
  context.fillRect(0, 0, 600, 400);
}

// Create a function to activate when the ship shoots. This should be an object that is tracked, so that you can see if it collides with enemies.
function shoot() {
  
}

// The main draw loop
function draw() {
  erase();
  let gameOver = false;
  // Draw and move the enemies. Remember to iterate over the list of them, and to move them base on their speed.
  

  // Check to see if an any enemy collides with your ship. If it does, set gameOver to be true.
  

  // Move the ship, based on if any of the movement flags are true.

  // Create a clamp code, so that if the ship would be out of bounds (off the canvas) it instead is drawn within the canvas.
  

  // Draw the player ship
  ship.draw();

  // Draw any and all bullets. Make sure to check:
  // 1) If the bullet collides with an enemy :: Destroy the bullet and the enemy, and add 1 to the player's score.
  // 2) If the bullet hits the wall of the canvas :: destroy the bullet.


  // Draw the score at the top left of the canvas.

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