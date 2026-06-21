import { create } from 'zustand';
import {
  Ball,
  Paddle,
  Brick,
  Particle,
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
  BRICK_ROWS,
  BRICK_COLS,
  BRICK_WIDTH,
  BRICK_HEIGHT,
  BRICK_PADDING,
  BRICK_OFFSET_TOP,
  BRICK_OFFSET_LEFT,
  PADDLE_WIDTH,
  PADDLE_HEIGHT,
  PADDLE_Y,
  BALL_RADIUS,
  BALL_INITIAL_SPEED,
  BRICK_COLORS_ROW1,
  BRICK_COLORS_ROW2,
  BRICK_COLORS_ROW3,
} from '@/types/game';

const HIGH_SCORE_KEY = 'breakout_high_score';

function loadHighScore(): number {
  try {
    const saved = localStorage.getItem(HIGH_SCORE_KEY);
    return saved ? parseInt(saved, 10) : 0;
  } catch {
    return 0;
  }
}

function saveHighScore(score: number): void {
  try {
    localStorage.setItem(HIGH_SCORE_KEY, score.toString());
  } catch {
    // ignore
  }
}

function createInitialBall(): Ball {
  return {
    x: CANVAS_WIDTH / 2,
    y: PADDLE_Y - BALL_RADIUS - 2,
    vx: 0,
    vy: 0,
    radius: BALL_RADIUS,
    speed: BALL_INITIAL_SPEED,
  };
}

function createInitialPaddle(): Paddle {
  return {
    x: (CANVAS_WIDTH - PADDLE_WIDTH) / 2,
    y: PADDLE_Y,
    width: PADDLE_WIDTH,
    height: PADDLE_HEIGHT,
  };
}

function createBricks(): Brick[] {
  const bricks: Brick[] = [];
  const colorRows = [BRICK_COLORS_ROW3, BRICK_COLORS_ROW2, BRICK_COLORS_ROW1];

  for (let row = 0; row < BRICK_ROWS; row++) {
    const colorSet = colorRows[row];
    const hp = row === BRICK_ROWS - 1 ? 1 : 2;

    for (let col = 0; col < BRICK_COLS; col++) {
      const colorIdx = col % colorSet.length;
      const { color, glow } = colorSet[colorIdx];

      bricks.push({
        x: BRICK_OFFSET_LEFT + col * (BRICK_WIDTH + BRICK_PADDING),
        y: BRICK_OFFSET_TOP + row * (BRICK_HEIGHT + BRICK_PADDING),
        width: BRICK_WIDTH,
        height: BRICK_HEIGHT,
        hp,
        maxHp: hp,
        color,
        glowColor: glow,
        destroyed: false,
      });
    }
  }
  return bricks;
}

interface GameStoreState {
  score: number;
  highScore: number;
  lives: number;
  isPlaying: boolean;
  isGameOver: boolean;
  isLaunched: boolean;
  ball: Ball;
  paddle: Paddle;
  bricks: Brick[];
  particles: Particle[];

  setScore: (score: number) => void;
  addScore: (points: number) => void;
  loseLife: () => void;
  startGame: () => void;
  resetGame: () => void;
  launchBall: () => void;
  setPaddleX: (x: number) => void;
  updateBall: (ball: Ball) => void;
  updateBrick: (index: number, brick: Partial<Brick>) => void;
  setBricks: (bricks: Brick[]) => void;
  setParticles: (particles: Particle[]) => void;
  addParticles: (particles: Particle[]) => void;
  setIsLaunched: (launched: boolean) => void;
  resetBall: () => void;
}

export const useGameStore = create<GameStoreState>((set, get) => ({
  score: 0,
  highScore: loadHighScore(),
  lives: 3,
  isPlaying: false,
  isGameOver: false,
  isLaunched: false,
  ball: createInitialBall(),
  paddle: createInitialPaddle(),
  bricks: createBricks(),
  particles: [],

  setScore: (score) => {
    const { highScore } = get();
    if (score > highScore) {
      saveHighScore(score);
      set({ score, highScore: score });
    } else {
      set({ score });
    }
  },

  addScore: (points) => {
    const { score, highScore } = get();
    const newScore = score + points;
    if (newScore > highScore) {
      saveHighScore(newScore);
      set({ score: newScore, highScore: newScore });
    } else {
      set({ score: newScore });
    }
  },

  loseLife: () => {
    const { lives } = get();
    const newLives = lives - 1;
    if (newLives <= 0) {
      set({ lives: 0, isGameOver: true, isPlaying: false, isLaunched: false });
    } else {
      set({ lives: newLives, isLaunched: false });
      get().resetBall();
    }
  },

  startGame: () => {
    set({
      isPlaying: true,
      isGameOver: false,
      isLaunched: false,
      score: 0,
      lives: 3,
      ball: createInitialBall(),
      paddle: createInitialPaddle(),
      bricks: createBricks(),
      particles: [],
    });
  },

  resetGame: () => {
    set({
      isPlaying: false,
      isGameOver: false,
      isLaunched: false,
      score: 0,
      lives: 3,
      ball: createInitialBall(),
      paddle: createInitialPaddle(),
      bricks: createBricks(),
      particles: [],
    });
  },

  launchBall: () => {
    const { ball, paddle } = get();
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 0.5;
    const speed = ball.speed;
    set({
      isLaunched: true,
      ball: {
        ...ball,
        x: paddle.x + paddle.width / 2,
        y: paddle.y - ball.radius - 2,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
      },
    });
  },

  setPaddleX: (x) => {
    const { paddle } = get();
    const clampedX = Math.max(0, Math.min(CANVAS_WIDTH - paddle.width, x - paddle.width / 2));
    set({ paddle: { ...paddle, x: clampedX } });

    if (!get().isLaunched) {
      const { ball } = get();
      set({
        ball: {
          ...ball,
          x: clampedX + paddle.width / 2,
        },
      });
    }
  },

  updateBall: (ball) => set({ ball }),

  updateBrick: (index, brick) => {
    const { bricks } = get();
    const newBricks = [...bricks];
    newBricks[index] = { ...newBricks[index], ...brick };
    set({ bricks: newBricks });
  },

  setBricks: (bricks) => set({ bricks }),

  setParticles: (particles) => set({ particles }),

  addParticles: (newParticles) => {
    const { particles } = get();
    set({ particles: [...particles, ...newParticles] });
  },

  setIsLaunched: (launched) => set({ isLaunched: launched }),

  resetBall: () => {
    const { paddle } = get();
    set({
      ball: {
        ...createInitialBall(),
        x: paddle.x + paddle.width / 2,
      },
    });
  },
}));
