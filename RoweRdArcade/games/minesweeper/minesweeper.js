
function startSnake(container) {
    container.innerHTML = `
      <h2>Snake</h2>
      <p>Use arrow keys or WASD to move.</p>
      <p>Score: <strong id="snake-score">0</strong>
         | Best: <strong id="snake-best">0</strong></p>
      <canvas id="snake-board" width="400" height="400"></canvas>
      <p id="snake-message">Press an arrow key to start.</p>
    `;
  
    const canvas = container.querySelector("#snake-board");
    const ctx = canvas.getContext("2d");
    const scoreEl = container.querySelector("#snake-score");
    const bestEl = container.querySelector("#snake-best");
    const message = container.querySelector("#snake-message");
  
    const size = 20;
    const cells = 20;
  
    let snake, food, direction, nextDirection;
    let score, running, timer;
  
    bestEl.textContent = Storage.get("highscore_snake", 0);
  
    function reset() {
      clearInterval(timer);
      snake = [{ x: 10, y: 10 }];
      food = { x: 15, y: 10 };
      direction = { x: 0, y: 0 };
      nextDirection = direction;
      score = 0;
      running = true;
      scoreEl.textContent = score;
      message.textContent = "Game running!";
      draw();
      timer = setInterval(tick, 110);
    }
  
    function draw() {
      ctx.fillStyle = "#101214";
      ctx.fillRect(0, 0, 400, 400);
  
      ctx.fillStyle = "#a6f27c";
      snake.forEach(part => {
        ctx.fillRect(
          part.x * size + 2,
          part.y * size + 2,
          size - 4,
          size - 4
        );
      });
  
      ctx.fillStyle = "#ff6767";
      ctx.fillRect(
        food.x * size + 4,
        food.y * size + 4,
        size - 8,
        size - 8
      );
    }
  
    function tick() {
      if (!running || (nextDirection.x === 0 &&
                       nextDirection.y === 0)) return;
  
      direction = nextDirection;
  
      const head = {
        x: snake[0].x + direction.x,
        y: snake[0].y + direction.y
      };
  
      const ate = head.x === food.x && head.y === food.y;
      const body = ate ? snake : snake.slice(0, -1);
  
      if (
        head.x < 0 || head.x >= cells ||
        head.y < 0 || head.y >= cells ||
        body.some(p => p.x === head.x && p.y === head.y)
      ) {
        running = false;
        clearInterval(timer);
        const best = Storage.saveHighScore("snake", score);
        bestEl.textContent = best;
        message.textContent = "Game over! Press Restart to play again.";
        return;
      }
  
      snake.unshift(head);
  
      if (ate) {
        score += 10;
        scoreEl.textContent = score;
  
        do {
          food = {
            x: Math.floor(Math.random() * cells),
            y: Math.floor(Math.random() * cells)
          };
        } while (snake.some(p =>
          p.x === food.x && p.y === food.y
        ));
      } else {
        snake.pop();
      }
  
      draw();
    }
  
    function handleKey(e) {
      const keys = {
        ArrowUp: { x: 0, y: -1 },
        w: { x: 0, y: -1 },
        ArrowDown: { x: 0, y: 1 },
        s: { x: 0, y: 1 },
        ArrowLeft: { x: -1, y: 0 },
        a: { x: -1, y: 0 },
        ArrowRight: { x: 1, y: 0 },
        d: { x: 1, y: 0 }
      };
  
      const move = keys[e.key];
      if (!move) return;
  
      e.preventDefault();
  
      if (move.x === -direction.x &&
          move.y === -direction.y) return;
  
      nextDirection = move;
    }
  
    window.addEventListener("keydown", handleKey);
    reset();
  
    return {
      destroy() {
        clearInterval(timer);
        window.removeEventListener("keydown", handleKey);
      },
      restart: reset
    };
  }
  