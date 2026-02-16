import { useState, useRef, useCallback } from 'react';
import type { HabitWithCompletion } from '../models/types';

interface HabitCircleButtonProps {
  habitWithCompletion: HabitWithCompletion;
  currentStreak: number;
  onComplete: () => void;
  onCardClick: () => void;
}

export default function HabitCircleButton({
  habitWithCompletion,
  currentStreak,
  onComplete,
  onCardClick,
}: HabitCircleButtonProps) {
  const { habit, isCompleted } = habitWithCompletion;
  const [fillProgress, setFillProgress] = useState(0);
  const animRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const pressedRef = useRef(false);

  const FILL_DURATION = 800; // ms

  const startFill = useCallback(() => {
    if (isCompleted) {
      onComplete();
      return;
    }
    pressedRef.current = true;
    startTimeRef.current = performance.now();

    const animate = (now: number) => {
      if (!pressedRef.current) return;
      const elapsed = now - startTimeRef.current;
      const progress = Math.min(elapsed / FILL_DURATION, 1);
      setFillProgress(progress);

      if (progress >= 1) {
        onComplete();
        pressedRef.current = false;
        setFillProgress(0);
        return;
      }
      animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);
  }, [isCompleted, onComplete]);

  const cancelFill = useCallback(() => {
    pressedRef.current = false;
    if (animRef.current) cancelAnimationFrame(animRef.current);
    setFillProgress(0);
  }, []);

  const sweepAngle = fillProgress * 360;

  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        {/* Main circle */}
        <div
          className={`relative w-64 h-64 rounded-full flex flex-col items-center justify-center cursor-pointer select-none transition-colors duration-300 ${
            isCompleted ? 'bg-sage-light' : 'bg-warm-gray'
          }`}
          onPointerDown={startFill}
          onPointerUp={cancelFill}
          onPointerLeave={cancelFill}
          onPointerCancel={cancelFill}
        >
          {/* Fill arc overlay */}
          {!isCompleted && fillProgress > 0 && (
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 256 256"
            >
              <path
                d={describeArc(128, 128, 128, -90, -90 + sweepAngle)}
                fill="rgba(181, 196, 177, 0.5)"
              />
            </svg>
          )}

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center gap-2 px-8">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onCardClick();
              }}
              className="text-medium-gray text-base tracking-widest hover:text-muted-charcoal"
            >
              &bull;&bull;&bull;
            </button>
            <span className="text-2xl font-medium text-dark-charcoal text-center leading-tight">
              {habit.name}
            </span>
            {isCompleted && (
              <span className="text-sm text-soft-sage">Done</span>
            )}
          </div>
        </div>

        {/* Streak badge */}
        {currentStreak > 0 && (
          <div className="absolute top-2 right-2 bg-warm-beige text-white text-xs font-bold px-3 py-1.5 rounded-xl">
            ⚡ {currentStreak} days
          </div>
        )}

        {/* Progress ring */}
        {!isCompleted && fillProgress > 0 && (
          <svg
            className="absolute -inset-1 w-[calc(100%+8px)] h-[calc(100%+8px)]"
            viewBox="0 0 272 272"
          >
            <path
              d={describeArc(136, 136, 134, -90, -90 + sweepAngle)}
              fill="none"
              stroke="#B5C4B1"
              strokeWidth="4"
            />
          </svg>
        )}
      </div>
    </div>
  );
}

function describeArc(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
): string {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? 0 : 1;

  return [
    'M', cx, cy,
    'L', start.x, start.y,
    'A', r, r, 0, largeArc, 0, end.x, end.y,
    'Z',
  ].join(' ');
}

function polarToCartesian(
  cx: number,
  cy: number,
  r: number,
  angleDeg: number
) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}
