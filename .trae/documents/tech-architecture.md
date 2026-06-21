## 1. 架构设计

```mermaid
graph TD
    A["App (入口)"] --> B["Game 组件 (主游戏容器)"]
    B --> C["HUD 组件 (分数/生命/最高分显示)"]
    B --> D["GameOverlay 组件 (开始/结束画面)"]
    B --> E["Canvas 渲染层 (游戏画面)"]
    B --> F["useGameEngine Hook (游戏核心逻辑)"]
    F --> G["物理/碰撞检测模块"]
    F --> H["游戏状态管理 (Zustand)"]
    H --> I["LocalStorage (最高分持久化)"]
```

## 2. 技术描述

- **前端框架**：React@18 + TypeScript
- **构建工具**：Vite@5
- **样式方案**：TailwindCSS@3
- **状态管理**：Zustand
- **游戏渲染**：HTML5 Canvas API
- **图标库**：lucide-react

## 3. 路由定义

| Route | Purpose |
|-------|---------|
| / | 游戏主页面，包含完整游戏界面 |

## 6. 数据模型

### 6.1 游戏实体类型定义

```typescript
interface Ball {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  speed: number;
}

interface Paddle {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface Brick {
  x: number;
  y: number;
  width: number;
  height: number;
  hp: number;        // 1 或 2
  maxHp: number;
  color: string;
  destroyed: boolean;
}

interface GameState {
  score: number;
  highScore: number;
  lives: number;
  isPlaying: boolean;
  isGameOver: boolean;
  isPaused: boolean;
  ball: Ball;
  paddle: Paddle;
  bricks: Brick[];
}
```

### 6.2 核心模块职责

| 模块 | 文件 | 职责 |
|------|------|------|
| 游戏引擎 Hook | `src/hooks/useGameEngine.ts` | 游戏主循环、物理更新、碰撞检测、状态管理 |
| 游戏状态 Store | `src/store/gameStore.ts` | 全局游戏状态、最高分持久化 |
| 游戏画布组件 | `src/components/GameCanvas.tsx` | Canvas 渲染所有游戏元素 |
| HUD 组件 | `src/components/HUD.tsx` | 显示分数、生命、最高分 |
| 覆盖层组件 | `src/components/GameOverlay.tsx` | 开始、暂停、结束画面 |
| 工具函数 | `src/utils/collision.ts` | 碰撞检测算法、物理计算 |
