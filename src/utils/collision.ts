import { Ball, Brick, Paddle } from '@/types/game';

export interface CollisionResult {
  hit: boolean;
  side?: 'top' | 'bottom' | 'left' | 'right';
}

export function checkBallPaddleCollision(ball: Ball, paddle: Paddle): CollisionResult {
  const closestX = Math.max(paddle.x, Math.min(ball.x, paddle.x + paddle.width));
  const closestY = Math.max(paddle.y, Math.min(ball.y, paddle.y + paddle.height));

  const dx = ball.x - closestX;
  const dy = ball.y - closestY;
  const distance = Math.sqrt(dx * dx + dy * dy);

  if (distance < ball.radius && ball.vy > 0) {
    return { hit: true, side: 'top' };
  }
  return { hit: false };
}

export function checkBallBrickCollision(ball: Ball, brick: Brick): CollisionResult {
  if (brick.destroyed) return { hit: false };

  const closestX = Math.max(brick.x, Math.min(ball.x, brick.x + brick.width));
  const closestY = Math.max(brick.y, Math.min(ball.y, brick.y + brick.height));

  const dx = ball.x - closestX;
  const dy = ball.y - closestY;
  const distance = Math.sqrt(dx * dx + dy * dy);

  if (distance < ball.radius) {
    const overlapX = ball.radius - Math.abs(dx);
    const overlapY = ball.radius - Math.abs(dy);

    if (overlapX < overlapY) {
      return { hit: true, side: ball.x < brick.x + brick.width / 2 ? 'left' : 'right' };
    } else {
      return { hit: true, side: ball.y < brick.y + brick.height / 2 ? 'top' : 'bottom' };
    }
  }
  return { hit: false };
}

export function calculatePaddleReboundAngle(
  ball: Ball,
  paddle: Paddle
): { vx: number; vy: number } {
  const hitPoint = (ball.x - paddle.x) / paddle.width;
  const angle = (hitPoint - 0.5) * Math.PI * 0.6;
  const speed = ball.speed;

  return {
    vx: Math.sin(angle) * speed,
    vy: -Math.abs(Math.cos(angle) * speed),
  };
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}
