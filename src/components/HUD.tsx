import { Heart, Trophy, Zap } from 'lucide-react';
import { useGameStore } from '@/store/gameStore';

export function HUD() {
  const { score, highScore, lives } = useGameStore();

  return (
    <div className="flex items-center justify-between w-full max-w-[800px] mb-4 px-2">
      <div className="flex items-center gap-2">
        <Zap className="w-5 h-5 text-cyan-400" strokeWidth={2.5} />
        <span className="text-cyan-400 font-mono text-sm tracking-wider">SCORE</span>
        <span
          className="text-white font-mono text-xl font-bold tracking-wider"
          style={{ textShadow: '0 0 10px rgba(0, 245, 255, 0.5)' }}
        >
          {score.toString().padStart(6, '0')}
        </span>
      </div>

      <div className="flex items-center gap-1">
        {[...Array(3)].map((_, i) => (
          <Heart
            key={i}
            className={`w-6 h-6 transition-all duration-300 ${
              i < lives
                ? 'text-pink-500 fill-pink-500'
                : 'text-gray-700'
            }`}
            style={
              i < lives
                ? { filter: 'drop-shadow(0 0 6px rgba(236, 72, 153, 0.6))' }
                : undefined
            }
            strokeWidth={2}
          />
        ))}
      </div>

      <div className="flex items-center gap-2">
        <Trophy className="w-5 h-5 text-yellow-400" strokeWidth={2.5} />
        <span className="text-yellow-400 font-mono text-sm tracking-wider">HIGH</span>
        <span
          className="text-white font-mono text-xl font-bold tracking-wider"
          style={{ textShadow: '0 0 10px rgba(250, 204, 21, 0.5)' }}
        >
          {highScore.toString().padStart(6, '0')}
        </span>
      </div>
    </div>
  );
}
