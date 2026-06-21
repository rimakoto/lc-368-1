import { Play, RotateCcw, Trophy, Gamepad2 } from 'lucide-react';
import { useGameStore } from '@/store/gameStore';

export function GameOverlay() {
  const { isPlaying, isGameOver, score, highScore, startGame } = useGameStore();

  if (isPlaying && !isGameOver) return null;

  return (
    <div className="absolute inset-0 flex items-center justify-center z-10 rounded-lg overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(10, 14, 39, 0.85) 0%, rgba(10, 14, 39, 0.95) 100%)',
          backdropFilter: 'blur(4px)',
        }}
      />

      <div className="relative flex flex-col items-center gap-6 px-8 py-10">
        {isGameOver ? (
          <>
            <div className="flex flex-col items-center gap-2">
              <h1
                className="text-5xl font-mono font-bold tracking-wider text-pink-500"
                style={{ textShadow: '0 0 30px rgba(236, 72, 153, 0.8)' }}
              >
                GAME OVER
              </h1>
              <div className="h-px w-48 bg-gradient-to-r from-transparent via-pink-500 to-transparent" />
            </div>

            <div className="flex flex-col items-center gap-4 mt-4">
              <div className="flex items-center gap-3">
                <Gamepad2 className="w-6 h-6 text-cyan-400" />
                <span className="text-cyan-400 font-mono text-lg tracking-wider">得分</span>
                <span
                  className="text-white font-mono text-3xl font-bold"
                  style={{ textShadow: '0 0 15px rgba(0, 245, 255, 0.6)' }}
                >
                  {score}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Trophy className="w-6 h-6 text-yellow-400" />
                <span className="text-yellow-400 font-mono text-lg tracking-wider">最高分</span>
                <span
                  className="text-white font-mono text-3xl font-bold"
                  style={{ textShadow: '0 0 15px rgba(250, 204, 21, 0.6)' }}
                >
                  {highScore}
                </span>
              </div>

              {score >= highScore && score > 0 && (
                <div
                  className="text-yellow-300 font-mono text-sm animate-pulse"
                  style={{ textShadow: '0 0 10px rgba(250, 204, 21, 0.8)' }}
                >
                  ★ 新纪录！ ★
                </div>
              )}
            </div>

            <button
              onClick={startGame}
              className="mt-6 group relative flex items-center gap-3 px-8 py-3 rounded-lg font-mono text-lg tracking-wider text-white overflow-hidden transition-all duration-300 hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #00f5ff 0%, #0088aa 100%)',
                boxShadow: '0 0 20px rgba(0, 245, 255, 0.4), 0 0 40px rgba(0, 245, 255, 0.2)',
              }}
            >
              <RotateCcw className="w-5 h-5" />
              <span>再来一局</span>
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, transparent 100%)',
                }}
              />
            </button>
          </>
        ) : (
          <>
            <div className="flex flex-col items-center gap-3">
              <h1
                className="text-6xl font-mono font-bold tracking-widest text-transparent bg-clip-text"
                style={{
                  backgroundImage:
                    'linear-gradient(135deg, #00f5ff 0%, #ff00ff 50%, #ffff00 100%)',
                  textShadow: '0 0 40px rgba(0, 245, 255, 0.3)',
                }}
              >
                BREAKOUT
              </h1>
              <p
                className="text-cyan-400 font-mono text-sm tracking-widest"
                style={{ textShadow: '0 0 10px rgba(0, 245, 255, 0.5)' }}
              >
                弹弹球消除
              </p>
              <div className="h-px w-64 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
            </div>

            <div className="flex flex-col items-center gap-2 text-gray-400 font-mono text-sm mt-2">
              <p>🎮 移动鼠标控制挡板</p>
              <p>🚀 点击或按空格键发射小球</p>
              <p>💎 击碎方块获得分数</p>
              <p>❤️ 三条生命，没接住球扣命</p>
            </div>

            {highScore > 0 && (
              <div className="flex items-center gap-2 mt-2">
                <Trophy className="w-5 h-5 text-yellow-400" />
                <span
                  className="text-yellow-300 font-mono text-base"
                  style={{ textShadow: '0 0 10px rgba(250, 204, 21, 0.5)' }}
                >
                  最高分: {highScore}
                </span>
              </div>
            )}

            <button
              onClick={startGame}
              className="mt-4 group relative flex items-center gap-3 px-10 py-4 rounded-lg font-mono text-xl tracking-wider text-white overflow-hidden transition-all duration-300 hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #00f5ff 0%, #ff00ff 100%)',
                boxShadow:
                  '0 0 30px rgba(0, 245, 255, 0.5), 0 0 60px rgba(255, 0, 255, 0.3)',
              }}
            >
              <Play className="w-6 h-6" />
              <span>开始游戏</span>
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, transparent 100%)',
                }}
              />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
