export interface Ball {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  speed: number;
}

export interface Paddle {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Brick {
  x: number;
  y: number;
  width: number;
  height: number;
  hp: number;
  maxHp: number;
  color: string;
  glowColor: string;
  destroyed: boolean;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

export interface GameState {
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
}

export const CANVAS_WIDTH = 800;
export const CANVAS_HEIGHT = 600;

export const BRICK_ROWS = 3;
export const BRICK_COLS = 10;
export const BRICK_WIDTH = 70;
export const BRICK_HEIGHT = 25;
export const BRICK_PADDING = 6;
export const BRICK_OFFSET_TOP = 60;
export const BRICK_OFFSET_LEFT = 35;

export const PADDLE_WIDTH = 120;
export const PADDLE_HEIGHT = 14;
export const PADDLE_Y = CANVAS_HEIGHT - 40;

export const BALL_RADIUS = 8;
export const BALL_INITIAL_SPEED = 5;
export const BALL_MAX_SPEED = 12;
export const SPEED_INCREMENT = 0.15;
export const SPEED_INCREMENT_SCORE = 50;

export const BRICK_COLORS_ROW1 = [
  { color: '#00f5ff', glow: '#00f5ff' },
  { color: '#ff00ff', glow: '#ff00ff' },
  { color: '#ffff00', glow: '#ffff00' },
  { color: '#00ff88', glow: '#00ff88' },
];

export const BRICK_COLORS_ROW2 = [
  { color: '#0088aa', glow: '#00f5ff' },
  { color: '#aa0088', glow: '#ff00ff' },
  { color: '#aaaa00', glow: '#ffff00' },
  { color: '#008844', glow: '#00ff88' },
];

export const BRICK_COLORS_ROW3 = [
  { color: '#6622aa', glow: '#aa44ff' },
  { color: '#882288', glow: '#ff44ff' },
  { color: '#aa4466', glow: '#ff6688' },
  { color: '#442288', glow: '#8844ff' },
];
