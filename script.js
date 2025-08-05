const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game variables
let player = {
    x: canvas.width / 2 - 25,
    y: canvas.height - 60,
    width: 50,
    height: 50,
    color: 'blue',
    speed: 5
};

let bullets = [];
let enemies = [];
let score = 0;

// Event Listeners
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        player.x -= player.speed;
    } else if (e.key === 'ArrowRight') {
        player.x += player.speed;
    } else if (e.key === ' ') {
        // Spacebar to shoot
        bullets.push({
            x: player.x + player.width / 2 - 2.5,
            y: player.y,
            width: 5,
            height: 10,
            color: 'red',
            speed: 7
        });
    }
});

// Game Loop
function gameLoop() {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw player
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // Update and draw bullets
    for (let i = 0; i < bullets.length; i++) {
        bullets[i].y -= bullets[i].speed;
        ctx.fillStyle = bullets[i].color;
        ctx.fillRect(bullets[i].x, bullets[i].y, bullets[i].width, bullets[i].height);

        // Remove off-screen bullets
        if (bullets[i].y < 0) {
            bullets.splice(i, 1);
            i--;
        }
    }

    // Update and draw enemies
    if (Math.random() < 0.02) { // Spawn new enemy
        enemies.push({
            x: Math.random() * (canvas.width - 50),
            y: 0,
            width: 50,
            height: 50,
            color: 'green',
            speed: 2
        });
    }

    for (let i = 0; i < enemies.length; i++) {
        enemies[i].y += enemies[i].speed;
        ctx.fillStyle = enemies[i].color;
        ctx.fillRect(enemies[i].x, enemies[i].y, enemies[i].width, enemies[i].height);

        // Remove off-screen enemies
        if (enemies[i].y > canvas.height) {
            enemies.splice(i, 1);
            i--;
        }
    }

    // Collision detection (bullets and enemies)
    for (let b = 0; b < bullets.length; b++) {
        for (let e = 0; e < enemies.length; e++) {
            if (bullets[b] && enemies[e] &&
                bullets[b].x < enemies[e].x + enemies[e].width &&
                bullets[b].x + bullets[b].width > enemies[e].x &&
                bullets[b].y < enemies[e].y + enemies[e].height &&
                bullets[b].y + bullets[b].height > enemies[e].y) {
                
                // Collision detected
                bullets.splice(b, 1);
                enemies.splice(e, 1);
                score += 10;
                b--; // Adjust index after removal
                e--; // Adjust index after removal
            }
        }
    }

    // Display score
    ctx.fillStyle = 'white';
    ctx.font = '20px Arial';
    ctx.fillText('Score: ' + score, 10, 30);

    requestAnimationFrame(gameLoop);
}

// Start the game
gameLoop();