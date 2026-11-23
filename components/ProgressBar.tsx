'use client';

import React from 'react';
import { Target, CheckCircle2, Flame } from 'lucide-react';

interface ProgressBarProps {
  current: number;
  total: number;
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const percentage = Math.min(100, Math.round((current / total) * 100));
  const isCompleted = current >= total;
  const remaining = total - current;

  let encouragementMessage = 'Empieza a tu ritmo natural';
  if (isCompleted) {
    encouragementMessage = '¡Meta alcanzada! Excelente trabajo';
  } else if (remaining <= 3 && current > 0) {
    encouragementMessage = '¡Casi terminas, últimos intentos!';
  } else if (percentage === 50) {
    encouragementMessage = '¡Ya vas a la mitad!';
  } else if (percentage > 0) {
    encouragementMessage = 'Buen ritmo, sigue así';
  }

  return (
    <div className="w-full mx-auto space-y-2.5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
        <div className="flex items-center gap-2">
          {isCompleted ? (
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-950/40 text-emerald-400 border border-emerald-500/30 shadow-sm animate-pop">
              <CheckCircle2 className="h-4 w-4" />
            </div>
          ) : (
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-secondary text-primary border border-border shadow-sm">
              <Target className="h-4 w-4" />
            </div>
          )}
          <span className="text-sm sm:text-base font-semibold text-foreground">
            Progreso de la sesión
          </span>
          <span className="hidden sm:inline text-muted-foreground/40">•</span>
          <span className="text-xs sm:text-sm text-muted-foreground font-normal flex items-center gap-1.5">
            {remaining <= 3 && current > 0 && <Flame className="h-3.5 w-3.5 text-primary inline animate-pulse" />}
            {encouragementMessage}
          </span>
        </div>

        <div className="flex items-center gap-2.5 self-end sm:self-auto font-mono">
          <div className="text-sm sm:text-base font-bold tabular-nums text-foreground">
            <span className="text-primary">{current}</span>
            <span className="text-muted-foreground mx-1">/</span>
            <span className="text-muted-foreground">{total}</span>
            <span className="text-xs text-muted-foreground ml-1.5 font-normal">intentos</span>
          </div>
          <span className="rounded-md bg-secondary border border-border px-2.5 py-0.5 text-xs font-mono font-medium text-foreground shadow-sm">
            {percentage}%
          </span>
        </div>
      </div>

      {/* Barra de progreso con efecto shimmer interactivo */}
      <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-secondary border border-border shadow-inner">
        <div
          className={`h-full transition-all duration-500 ease-out rounded-full relative overflow-hidden ${
            isCompleted
              ? 'bg-emerald-500 shadow-sm shadow-emerald-500/40'
              : 'bg-primary shadow-sm shadow-primary/30'
          }`}
          style={{ width: `${percentage}%` }}
        >
          {/* Shimmer deslizante cuando la barra está en progreso */}
          {!isCompleted && percentage > 0 && (
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
          )}
        </div>
      </div>
    </div>
  );
}
