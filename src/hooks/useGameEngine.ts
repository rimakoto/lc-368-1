import { useEffect, useRef, useCallback } from 'react';
import { useGameStore } from '@/store/gameStore';
import {
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
  BALL_MAX_SPEED,
  SPEED_INCREMENT,
  SPEED_INCREMENT_SCORE,
  Particle,
} from '@/types/game';
import {
  checkBallPaddleCollision,
  checkBallBrickCollision,
  calculatePaddleReboundAngle,
} from '@/utils/collision';

export function useGameEngine() {
  const animationRef = useRef<number | null>(null);
  const lastScoreMilestone = useRef<number>(0);

  const {
    isPlaying,
    isLaunched,
    isGameOver,
    ball,
    paddle,
    bricks,
    particles,
    score,
    updateBall,
    addScore,
    loseLife,
    updateBrick,
    setParticles,
    addParticles,
  } = useGameStore();

  const createParticles = useCallback((x: number, y: number, color: string, count: number = 8) => {
    const newParticles: Particle[] = [];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.3;
      const speed = 2 + Math.random() * 3;
      newParticles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 30,
        maxLife: 30,
        color,
        size: 2 + Math.random() * 3,
      });
    }
    return newParticles;
  }, []);

  const updateParticles = useCallback(() => {
    const updated = particles
      .map((p) => ({
        ...p,
        x: p.x + p.vx,
        y: p.y + p.vy,
        vy: p.vy + 0.05,
        life: p.life - 1,
      }))
      .filter((p) => p.life > 0);
    setParticles(updated);
  }, [particles, setParticles]);

  const checkAllBricksDestroyed = useCallback(() => {
    return bricks.every((b) => b.destroyed);
  }, [bricks]);

  const gameLoop = useCallback(() => {
    if (!isPlaying || isGameOver) return;

    if (!isLaunched) {
      updateParticles();
      animationRef.current = requestAnimationFrame(gameLoop);
      return;
    }

    let newBall = { ...ball };

    newBall.x += newBall.vx;
    newBall.y += newBall.vy;

    if (newBall.x - newBall.radius <= 0) {
      newBall.x = newBall.radius;
      newBall.vx = Math.abs(newBall.vx);
    }
    if (newBall.x + newBall.radius >= CANVAS_WIDTH) {
      newBall.x = CANVAS_WIDTH - newBall.radius;
      newBall.vx = -Math.abs(newBall.vx);
    }
    if (newBall.y - newBall.radius <= 0) {
      newBall.y = newBall.radius;
      newBall.vy = Math.abs(newBall.vy);
    }

    if (newBall.y + newBall.radius >= CANVAS_HEIGHT) {
      loseLife();
      animationRef.current = requestAnimationFrame(gameLoop);
      return;
    }

    const paddleHit = checkBallPaddleCollision(newBall, paddle);
    if (paddleHit.hit) {
      const rebound = calculatePaddleReboundAngle(newBall, paddle);
      newBall.vx = rebound.vx;
      newBall.vy = rebound.vy;
      newBall.y = paddle.y - newBall.radius - 1;
    }

    for (let i = 0; i < bricks.length; i++) {
      const brick = bricks[i];
      if (brick.destroyed) continue;

      const hit = checkBallBrickCollision(newBall, brick);
      if (hit.hit) {
        if (hit.side === 'top' || hit.side === 'bottom') {
          newBall.vy = -newBall.vy;
        } else {
          newBall.vx = -newBall.vx;
        }

        const newHp = brick.hp - 1;
        const brickCenterX = brick.x + brick.width / 2;
        const brickCenterY = brick.y + brick.height / 2;

        if (newHp <= 0) {
          updateBrick(i, { destroyed: true, hp: 0 });
          const points = brick.maxHp * 10;
          addScore(points);
          addParticles(createParticles(brickCenterX, brickCenterY, brick.glowColor, 12));
        } else {
          updateBrick(i, { hp: newHp });
          addParticles(createParticles(brickCenterX, brickCenterY, brick.glowColor, 4));
          addScore(5);
        }

        break;
      }
    }

    const currentMilestone = Math.floor(score / SPEED_INCREMENT_SCORE);
    if (currentMilestone > lastScoreMilestone.current && newBall.speed < BALL_MAX_SPEED) {
      const speedIncrease = (currentMilestone - lastScoreMilestone.current) * SPEED_INCREMENT;
      const newSpeed = Math.min(newBall.speed + speedIncrease, BALL_MAX_SPEED);
      const speedRatio = newSpeed / newBall.speed;
      newBall.speed = newSpeed;
      newBall.vx *= speedRatio;
      newBall.vy *= speedRatio;
      lastScoreMilestone.current = currentMilestone;
    }

    updateBall(newBall);
    updateParticles();

    if (checkAllBricksDestroyed()) {
      useGameStore.getState().resetGame();
      useGameStore.getState().startGame();
      lastScoreMilestone.current = 0;
    }

    animationRef.current = requestAnimationFrame(gameLoop);
  }, [
    isPlaying,
    isLaunched,
    isGameOver,
    ball,
    paddle,
    bricks,
    particles,
    score,
    updateBall,
    addScore,
    loseLife,
    updateBrick,
    setParticles,
    addParticles,
    updateParticles,
    createParticles,
    checkAllBricksDestroyed,
  ]);

  useEffect(() => {
    if (isPlaying && !isGameOver) {
      lastScoreMilestone.current = Math.floor(score / SPEED_INCREMENT_SCORE);
      animationRef.current = requestAnimationFrame(gameLoop);
    }
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
    };
  }, [isPlaying, isGameOver, gameLoop]);
}
