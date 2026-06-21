import { HUD } from '@/components/HUD';
import { GameCanvas } from '@/components/GameCanvas';
import { GameOverlay } from '@/components/GameOverlay';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 overflow-hidden relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(0, 245, 255, 0.08) 0%, transparent 60%), radial-gradient(ellipse at 80% 80%, rgba(255, 0, 255, 0.06) 0%, transparent 50%), radial-gradient(ellipse at 20% 70%, rgba(255, 255, 0, 0.04) 0%, transparent 50%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center">
        <h1
          className="text-2xl font-mono font-bold tracking-widest mb-6 text-transparent bg-clip-text"
          style={{
            backgroundImage: 'linear-gradient(90deg, #00f5ff, #ff00ff, #ffff00)',
          }}
        >
          ★ NEON BREAKOUT ★
        </h1>

        <HUD />

        <div className="relative">
          <GameCanvas />
          <GameOverlay />
        </div>

        <p className="mt-6 text-gray-500 font-mono text-xs tracking-wider">
          移动鼠标 → 控制挡板 ｜ 点击/空格 → 发射小球
        </p>
      </div>
    </div>
  );
}
