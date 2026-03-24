import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, RotateCcw } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };

interface Point {
  x: number;
  y: number;
}

export const SnakeGame: React.FC<{ onScoreChange: (score: number) => void }> = ({ onScoreChange }) => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const gameLoopRef = useRef<number | null>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check collision with self
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check if food eaten
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => {
          const newScore = s + 10;
          onScoreChange(newScore);
          return newScore;
        });
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, generateFood, onScoreChange]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused(p => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const speed = Math.max(50, 150 - Math.floor(score / 50) * 10);
    gameLoopRef.current = window.setInterval(moveSnake, speed);
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, score]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood({ x: 5, y: 5 });
    setScore(0);
    onScoreChange(0);
    setIsGameOver(false);
    setIsPaused(false);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative p-1 bg-black glitch-border">
        <div 
          className="grid gap-px bg-[#1a1a1a]" 
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
            width: 'min(80vw, 400px)',
            height: 'min(80vw, 400px)'
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isSnakeHead = snake[0].x === x && snake[0].y === y;
            const isSnakeBody = snake.slice(1).some(s => s.x === x && s.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div
                key={i}
                className={`w-full h-full transition-all duration-75 ${
                  isSnakeHead ? 'bg-glitch-cyan shadow-[-2px_0_var(--color-glitch-magenta)]' :
                  isSnakeBody ? 'bg-glitch-cyan/30' :
                  isFood ? 'bg-glitch-magenta animate-pulse' :
                  'bg-black/40'
                }`}
              />
            );
          })}
        </div>

        {(isGameOver || isPaused) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-md">
            {isGameOver ? (
              <div className="text-center p-8 glitch-border bg-black">
                <h2 
                  className="text-2xl font-pixel text-glitch-magenta glitch-text mb-6"
                  data-text="SYSTEM_FAILURE"
                >
                  SYSTEM_FAILURE
                </h2>
                <p className="text-sm font-pixel text-white mb-8">SCORE: {score}</p>
                <button
                  onClick={resetGame}
                  className="w-16 h-16 flex items-center justify-center bg-glitch-magenta text-black hover:bg-glitch-cyan transition-colors shadow-[4px_4px_0_#00ffff]"
                >
                  <RotateCcw size={32} strokeWidth={3} />
                </button>
              </div>
            ) : (
              <div className="text-center p-8 glitch-border bg-black">
                <div className="mb-8 flex justify-center">
                  <div className="p-4 bg-glitch-cyan/10 border-2 border-glitch-cyan shadow-[-4px_0_var(--color-glitch-magenta)] tear">
                    <Pause size={48} className="text-glitch-cyan" fill="currentColor" />
                  </div>
                </div>
                <button
                  onClick={() => setIsPaused(false)}
                  className="w-16 h-16 flex items-center justify-center bg-glitch-cyan text-black hover:bg-glitch-magenta transition-colors shadow-[4px_4px_0_#ff00ff]"
                >
                  <Play size={32} className="ml-1" fill="currentColor" />
                </button>
                <p className="mt-8 text-[10px] font-pixel text-glitch-cyan/60 animate-pulse">PRESS_SPACE_TO_RESUME</p>
              </div>
            )}
          </div>
        )}
      </div>
      
      <div className="flex gap-12 font-pixel text-[10px] uppercase">
        <div className="flex flex-col items-center gap-2">
          <span className="text-glitch-cyan/40">NODE_COUNT</span>
          <span className="text-2xl text-glitch-cyan glitch-text" data-text={score}>{score}</span>
        </div>
      </div>
    </div>
  );
};
