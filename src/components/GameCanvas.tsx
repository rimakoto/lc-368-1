import { useEffect, useRef } from 'react';
import { useGameStore } from '@/store/gameStore';
import { CANVAS_WIDTH, CANVAS_HEIGHT } from '@/types/game';
import { useGameEngine } from '@/hooks/useGameEngine';

export function GameCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { ball, paddle, bricks, particles, setPaddleX, launchBall, isPlaying, isLaunched } =
    useGameStore();

  useGameEngine();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#0a0e27';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    ctx.strokeStyle = 'rgba(0, 245, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= CANVAS_WIDTH; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, CANVAS_HEIGHT);
      ctx.stroke();
    }
    for (let y = 0; y <= CANVAS_HEIGHT; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(CANVAS_WIDTH, y);
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(0, 245, 255, 0.3)';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, CANVAS_WIDTH - 2, CANVAS_HEIGHT - 2);

    bricks.forEach((brick) => {
      if (brick.destroyed) return;

      const opacity = brick.hp / brick.maxHp;
      ctx.save();
      ctx.shadowColor = brick.glowColor;
      ctx.shadowBlur = 15;

      const gradient = ctx.createLinearGradient(
        brick.x,
        brick.y,
        brick.x,
        brick.y + brick.height
      );
      gradient.addColorStop(0, brick.color);
      gradient.addColorStop(1, adjustBrightness(brick.color, -30));

      ctx.fillStyle = gradient;
      ctx.globalAlpha = 0.4 + opacity * 0.6;
      roundRect(ctx, brick.x, brick.y, brick.width, brick.height, 3);
      ctx.fill();

      ctx.globalAlpha = 1;
      ctx.strokeStyle = brick.glowColor;
      ctx.lineWidth = 1.5;
      roundRect(ctx, brick.x, brick.y, brick.width, brick.height, 3);
      ctx.stroke();

      if (brick.maxHp > 1 && brick.hp < brick.maxHp) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.font = 'bold 12px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(
          brick.hp.toString(),
          brick.x + brick.width / 2,
          brick.y + brick.height / 2
        );
      }

      ctx.restore();
    });

    particles.forEach((p) => {
      const alpha = p.life / p.maxLife;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 8;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * alpha, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    ctx.save();
    ctx.shadowColor = '#00f5ff';
    ctx.shadowBlur = 20;

    const paddleGradient = ctx.createLinearGradient(
      paddle.x,
      paddle.y,
      paddle.x,
      paddle.y + paddle.height
    );
    paddleGradient.addColorStop(0, '#00f5ff');
    paddleGradient.addColorStop(0.5, '#0088aa');
    paddleGradient.addColorStop(1, '#00f5ff');

    ctx.fillStyle = paddleGradient;
    roundRect(ctx, paddle.x, paddle.y, paddle.width, paddle.height, 6);
    ctx.fill();

    ctx.strokeStyle = '#00f5ff';
    ctx.lineWidth = 2;
    roundRect(ctx, paddle.x, paddle.y, paddle.width, paddle.height, 6);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.shadowColor = '#ffffff';
    ctx.shadowBlur = 25;

    const ballGradient = ctx.createRadialGradient(
      ball.x - ball.radius * 0.3,
      ball.y - ball.radius * 0.3,
      0,
      ball.x,
      ball.y,
      ball.radius
    );
    ballGradient.addColorStop(0, '#ffffff');
    ballGradient.addColorStop(0.4, '#00f5ff');
    ballGradient.addColorStop(1, '#0088aa');

    ctx.fillStyle = ballGradient;
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    if (!isLaunched && isPlaying) {
      ctx.save();
      ctx.fillStyle = 'rgba(0, 245, 255, 0.8)';
      ctx.font = '16px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.shadowColor = '#00f5ff';
      ctx.shadowBlur = 10;
      ctx.fillText('点击或按空格键发射', CANVAS_WIDTH / 2, CANVAS_HEIGHT - 80);
      ctx.restore();
    }
  }, [ball, paddle, bricks, particles, isLaunched, isPlaying]);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = CANVAS_WIDTH / rect.width;
    const x = (e.clientX - rect.left) * scaleX;
    setPaddleX(x);
  };

  const handleClick = () => {
    if (isPlaying && !isLaunched) {
      launchBall();
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' && isPlaying && !isLaunched) {
        e.preventDefault();
        launchBall();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, isLaunched, launchBall]);

  return (
    <canvas
      ref={canvasRef}
      width={CANVAS_WIDTH}
      height={CANVAS_HEIGHT}
      className="rounded-lg shadow-2xl cursor-none max-w-full"
      style={{
        boxShadow: '0 0 60px rgba(0, 245, 255, 0.3), 0 0 120px rgba(0, 245, 255, 0.1)',
      }}
      onMouseMove={handleMouseMove}
      onClick={handleClick}
    />
  );
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function adjustBrightness(hex: string, percent: number): string {
  const num = parseInt(hex.replace('#', ''), 16);
  const amt = Math.round(2.55 * percent);
  const R = (num >> 16) + amt;
  const G = ((num >> 8) & 0x00ff) + amt;
  const B = (num & 0x0000ff) + amt;
  return (
    '#' +
    (
      0x1000000 +
      (R < 255 ? (R < 1 ? 0 : R) : 255) * 0x10000 +
      (G < 255 ? (G < 1 ? 0 : G) : 255) * 0x100 +
      (B < 255 ? (B < 1 ? 0 : B) : 255)
    )
      .toString(16)
      .slice(1)
  );
}
