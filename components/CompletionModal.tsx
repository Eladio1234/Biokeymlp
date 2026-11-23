'use client';

import React from 'react';
import { Award, ArrowRight, RotateCcw, CheckCircle2, Zap, Timer } from 'lucide-react';

interface CompletionModalProps {
  totalSaved: number;
  target: number;
  participantName: string;
  fastestMs?: number | null;
  avgDurationMs?: number | null;
  onMoreAttempts: () => void;
  onHome: () => void;
}

export function CompletionModal({
  totalSaved,
  target,
  participantName,
  fastestMs,
  avgDurationMs,
  onMoreAttempts,
  onHome,
}: CompletionModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/85 p-4 sm:p-6 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl rounded-2xl border border-border bg-card p-6 sm:p-10 shadow-2xl text-center overflow-hidden">
        
        {/* Glow sutil en el fondo de celebración */}
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

        {/* Icono de premio */}
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary border border-border text-emerald-400 shadow-sm animate-pop">
          <Award className="h-9 w-9" />
        </div>

        {/* Badge de logro (verde funcional de éxito) */}
        <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-950/40 border border-emerald-500/30 px-3.5 py-1 text-xs sm:text-sm font-semibold text-emerald-400 mb-3 shadow-sm">
          <CheckCircle2 className="h-4 w-4" />
          <span>Meta de sesión completada</span>
        </div>

        {/* Título de agradecimiento */}
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground mb-2">
          ¡Muchas gracias, {participantName}!
        </h2>

        <p className="text-sm text-muted-foreground leading-relaxed mb-6 max-w-md mx-auto">
          Tus muestras biométricas fueron registradas con precisión temporal limpia y ya están guardadas en Supabase para el entrenamiento del modelo MLP.
        </p>

        {/* Resumen de métricas con tokens semánticos */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 rounded-xl bg-secondary/50 border border-border p-4 mb-6">
          <div className="text-center p-2">
            <span className="block text-2xl sm:text-3xl font-extrabold font-mono text-foreground">
              {totalSaved}
            </span>
            <span className="text-xs text-muted-foreground mt-1 block">
              Muestras guardadas
            </span>
          </div>

          <div className="text-center p-2 border-x border-border">
            <span className="block text-2xl sm:text-3xl font-extrabold font-mono text-foreground">
              {fastestMs ? `${(fastestMs / 1000).toFixed(2)}s` : '--'}
            </span>
            <span className="text-xs text-muted-foreground mt-1 flex items-center justify-center gap-1">
              <Zap className="h-3.5 w-3.5 text-muted-foreground" />
              <span>Mejor tiempo</span>
            </span>
          </div>

          <div className="text-center p-2 col-span-2 sm:col-span-1 border-t sm:border-t-0 border-border">
            <span className="block text-2xl sm:text-3xl font-extrabold font-mono text-foreground">
              {avgDurationMs ? `${(avgDurationMs / 1000).toFixed(2)}s` : '--'}
            </span>
            <span className="text-xs text-muted-foreground mt-1 flex items-center justify-center gap-1">
              <Timer className="h-3.5 w-3.5 text-muted-foreground" />
              <span>Promedio</span>
            </span>
          </div>
        </div>

        {/* Botones de acción */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={onMoreAttempts}
            className="flex-1 h-12 flex items-center justify-center gap-2 rounded-xl bg-secondary hover:bg-accent border border-border py-2.5 px-4 text-sm font-medium text-foreground transition shadow-sm active:scale-[0.99] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4 text-muted-foreground" />
            <span>Hacer más intentos</span>
          </button>

          <button
            onClick={onHome}
            className="flex-1 h-12 flex items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary/90 py-2.5 px-4 text-sm font-bold text-primary-foreground transition shadow-sm active:scale-[0.99] cursor-pointer"
          >
            <span>Volver al inicio</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
