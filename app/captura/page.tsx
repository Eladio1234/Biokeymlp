'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { 
  CheckCircle2, 
  AlertCircle, 
  RotateCcw, 
  Activity, 
  Zap, 
  Timer,
  Info,
  Type,
  Ban,
  Gauge,
  Flame
} from 'lucide-react';
import { 
  ParticipantSession, 
  KeystrokeSamplePayload 
} from '@/types/keystroke';
import { 
  TARGET_PHRASE, 
  KeystrokeRecorder 
} from '@/lib/keystroke';
import { insertKeystrokeSample } from '@/lib/supabase';
import { Header } from '@/components/Header';
import { InteractivePhrase } from '@/components/InteractivePhrase';
import { ProgressBar } from '@/components/ProgressBar';
import { CompletionModal } from '@/components/CompletionModal';
import { MobileBlocker } from '@/components/MobileBlocker';
import { useDeviceDetection } from '@/hooks/useDeviceDetection';
import { useLanguage } from '@/components/Providers';

type CaptureErrorState =
  | {
      kind: 'recorder';
      code?: 'backspace' | 'enter' | 'mismatch';
      expectedChar?: string;
      actualChar?: string;
    }
  | {
      kind: 'supabase';
      detail: string;
    }
  | null;

export default function CapturaPage() {
  const router = useRouter();
  const { isMobileOrTablet, isClient } = useDeviceDetection();
  const { t } = useLanguage();

  const [session, setSession] = useState<ParticipantSession | null>(null);
  const [completedAttempts, setCompletedAttempts] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [hasError, setHasError] = useState(false);
  const [errorState, setErrorState] = useState<CaptureErrorState>(null);
  const [successToast, setSuccessToast] = useState<{ durationSeconds: string; isRecord: boolean } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  // Estadísticas del intento
  const [lastDurationMs, setLastDurationMs] = useState<number | null>(null);
  const [fastestMs, setFastestMs] = useState<number | null>(null);
  const [durationsHistory, setDurationsHistory] = useState<number[]>([]);

  // Instancia del grabador de tecleo
  const recorderRef = useRef<KeystrokeRecorder | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const clearErrorTimerRef = useRef<NodeJS.Timeout | null>(null);
  const clearToastTimerRef = useRef<NodeJS.Timeout | null>(null);

  if (!recorderRef.current) {
    recorderRef.current = new KeystrokeRecorder(TARGET_PHRASE);
  }

  // Cargar sesión de sessionStorage al montar
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = sessionStorage.getItem('keystroke_session');
      if (!stored) {
        router.replace('/');
        return;
      }
      try {
        const parsed = JSON.parse(stored) as ParticipantSession;
        setSession(parsed);
      } catch {
        router.replace('/');
      }
    }
  }, [router]);

  // Mantener foco automático permanente
  const focusInput = useCallback(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  useEffect(() => {
    focusInput();
  }, [focusInput, completedAttempts, isFinished]);

  // Manejar keydown
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!session || isFinished) return;

    const recorder = recorderRef.current;
    if (!recorder) return;

    const result = recorder.handleKeyDown(e.nativeEvent);

    if (result.action === 'ignored') {
      return;
    }

    if (result.action === 'error') {
      // Reiniciar intento inmediatamente
      setCurrentText('');
      setHasError(true);
      setErrorState({
        kind: 'recorder',
        code: result.errorCode,
        expectedChar: result.expectedChar,
        actualChar: result.actualChar,
      });

      if (clearErrorTimerRef.current) clearTimeout(clearErrorTimerRef.current);
      clearErrorTimerRef.current = setTimeout(() => {
        setHasError(false);
      }, 400);

      return;
    }

    if (result.action === 'continue') {
      setHasError(false);
      setErrorState(null);
      setCurrentText(recorder.getCurrentText());
    }
  };

  // Manejar keyup
  const handleKeyUp = async (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!session || isFinished) return;

    const recorder = recorderRef.current;
    if (!recorder) return;

    const result = recorder.handleKeyUp(e.nativeEvent);

    if (result.action === 'ignored' || result.action === 'continue') {
      return;
    }

    if (result.action === 'complete') {
      // Intento completado: 23 caracteres + rollover finalizado
      const duration = result.totalDurationMs || 0;
      const events = result.events || [];

      setCurrentText('');
      setIsSubmitting(true);

      const payload: KeystrokeSamplePayload = {
        label: session.label,
        participant_name: session.participantName,
        keyboard_type: session.keyboardType,
        phrase: TARGET_PHRASE,
        raw_events: events,
        total_duration_ms: duration,
      };

      // Inserción directa en Supabase sin .select()
      const insertResult = await insertKeystrokeSample(payload);

      setIsSubmitting(false);

      if (insertResult.success) {
        const nextCount = completedAttempts + 1;
        setCompletedAttempts(nextCount);
        setLastDurationMs(duration);

        const isNewRecord = fastestMs === null || duration < fastestMs;
        setFastestMs((prev) => (prev === null ? duration : Math.min(prev, duration)));
        setDurationsHistory((prev) => [...prev, duration]);

        setSuccessToast({
          durationSeconds: (duration / 1000).toFixed(2),
          isRecord: isNewRecord && nextCount > 1,
        });

        if (clearToastTimerRef.current) clearTimeout(clearToastTimerRef.current);
        clearToastTimerRef.current = setTimeout(() => {
          setSuccessToast(null);
        }, 2400);

        // Si se alcanzó la meta
        if (nextCount >= session.targetAttempts) {
          setIsFinished(true);
        }
      } else {
        setErrorState({
          kind: 'supabase',
          detail: insertResult.error || 'Error',
        });
      }
    }
  };

  const handleManualResetAttempt = () => {
    recorderRef.current?.reset();
    setCurrentText('');
    setHasError(false);
    setErrorState(null);
    focusInput();
  };

  const handleExitSession = () => {
    if (completedAttempts > 0 && completedAttempts < (session?.targetAttempts || 0)) {
      if (confirm(t.capture.exitConfirm(completedAttempts, session?.targetAttempts || 0))) {
        sessionStorage.removeItem('keystroke_session');
        router.push('/');
      }
    } else {
      sessionStorage.removeItem('keystroke_session');
      router.push('/');
    }
  };

  if (!session) {
    return null;
  }

  const avgDurationMs = durationsHistory.length > 0
    ? Number((durationsHistory.reduce((a, b) => a + b, 0) / durationsHistory.length).toFixed(0))
    : null;

  const resolvedErrorMessage = (() => {
    if (!errorState) return null;
    if (errorState.kind === 'supabase') {
      return t.capture.supabaseError(errorState.detail);
    }
    if (errorState.code === 'backspace') {
      return t.capture.recorderErrors.backspace;
    }
    if (errorState.code === 'enter') {
      return t.capture.recorderErrors.enter;
    }
    if (errorState.code === 'mismatch' && errorState.expectedChar !== undefined && errorState.actualChar !== undefined) {
      const expected = errorState.expectedChar === ' ' ? t.capture.recorderErrors.spaceKey : errorState.expectedChar;
      return t.capture.recorderErrors.mismatch(expected, errorState.actualChar);
    }
    return t.capture.recorderErrors.fallback;
  })();

  return (
    <>
      {isClient && isMobileOrTablet && <MobileBlocker />}

      <Header session={session} onExit={handleExitSession} />

      {/* Contenedor amplio max-w-5xl sin scrollbar horizontal */}
      <main 
        onClick={focusInput} 
        className="mx-auto w-full max-w-5xl px-4 sm:px-6 py-6 sm:py-8 min-h-[calc(100vh-76px)] flex flex-col justify-between gap-6 cursor-text select-none overflow-x-hidden animate-fadeIn"
      >
        {/* SECCIÓN SUPERIOR: Barra de progreso e instrucciones en chips */}
        <div className="space-y-5">
          <ProgressBar
            current={completedAttempts}
            total={session.targetAttempts}
          />

          {/* 3 Chips de Instrucciones con alto contraste en claro y oscuro */}
          <div className="flex flex-col items-center justify-center space-y-2 pt-1">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-xl bg-primary/8 dark:bg-primary/5 border border-primary/25 dark:border-primary/20 hover:border-primary/45 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-foreground shadow-sm transition-colors whitespace-nowrap">
                <Type className="h-4 w-4 text-primary shrink-0" />
                <span>{t.capture.chipLowercase}</span>
              </span>

              <span className="inline-flex items-center gap-2 rounded-xl bg-amber-500/10 dark:bg-amber-500/5 border border-amber-600/30 dark:border-amber-500/20 hover:border-amber-600/50 dark:hover:border-amber-500/40 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-foreground shadow-sm transition-colors whitespace-nowrap">
                <Ban className="h-4 w-4 text-amber-700 dark:text-amber-400 shrink-0" />
                <span>{t.capture.chipNoBackspace}</span>
              </span>

              <span className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/5 border border-emerald-600/30 dark:border-emerald-500/20 hover:border-emerald-600/50 dark:hover:border-emerald-500/40 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-foreground shadow-sm transition-colors whitespace-nowrap">
                <Gauge className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                <span>{t.capture.chipNaturalPace}</span>
              </span>
            </div>

            <p className="text-xs text-muted-foreground text-center font-normal">
              {t.capture.instructionsSub}
            </p>
          </div>
        </div>

        {/* SECCIÓN CENTRAL: Frase Interactiva y Área de Entrada */}
        <div className="flex flex-col items-center justify-center my-auto py-2 space-y-4">
          
          {/* Guía interactiva de la frase "sistema contra intrusos" */}
          <InteractivePhrase
            currentText={currentText}
            hasError={hasError}
          />

          {/* Input accesible invisible que captura los eventos keydown / keyup */}
          <div className="relative w-full max-w-md mx-auto">
            <input
              ref={inputRef}
              type="text"
              value={currentText}
              onChange={() => {}}
              onKeyDown={handleKeyDown}
              onKeyUp={handleKeyUp}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              onPaste={(e) => e.preventDefault()}
              onDrop={(e) => e.preventDefault()}
              onContextMenu={(e) => e.preventDefault()}
              className="w-full opacity-0 absolute inset-0 -z-10 pointer-events-auto h-12"
              aria-label={t.capture.inputAriaLabel}
              autoFocus
            />

            {/* Indicador de estado de foco interactivo */}
            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground text-center">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="hover:text-foreground transition-colors font-medium">
                {t.capture.focusActive}
              </span>
            </div>
          </div>

          {/* Área de Notificaciones y Feedback funcional */}
          <div className="min-h-[44px] flex items-center justify-center">
            {resolvedErrorMessage ? (
              <div
                role="alert"
                className="flex items-center gap-2.5 rounded-xl bg-destructive/10 dark:bg-destructive/15 border border-destructive/40 px-5 py-2.5 text-xs sm:text-sm font-semibold text-destructive shadow-sm animate-shake"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-destructive" />
                <span>{resolvedErrorMessage}</span>
              </div>
            ) : successToast ? (
              <div
                role="status"
                className="flex items-center gap-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-600/40 dark:border-emerald-500/40 px-5 py-2.5 text-xs sm:text-sm font-bold text-emerald-800 dark:text-emerald-400 shadow-sm animate-pop"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
                <span>{t.capture.savedToast(successToast.durationSeconds)}</span>
                {successToast.isRecord && (
                  <span className="ml-2 inline-flex items-center gap-1 rounded bg-amber-100 dark:bg-amber-500/15 border border-amber-600/35 dark:border-amber-500/30 px-2 py-0.5 text-[11px] font-bold text-amber-900 dark:text-amber-300">
                    <Flame className="h-3 w-3 text-amber-700 dark:text-amber-400 inline" />
                    {t.capture.newRecord}
                  </span>
                )}
              </div>
            ) : isSubmitting ? (
              <div className="flex items-center gap-2 rounded-xl bg-card border border-border px-4 py-2 text-xs text-muted-foreground shadow-sm">
                <Activity className="h-4 w-4 shrink-0 animate-spin text-primary" />
                <span>{t.capture.savingSample}</span>
              </div>
            ) : null}
          </div>
        </div>

        {/* SECCIÓN INFERIOR: Panel de telemetría con alto contraste */}
        <div className="border-t border-border pt-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            
            {/* Métrica 1: Última duración */}
            <div className="rounded-xl border border-border bg-card p-3 sm:p-4 text-center shadow-sm hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-150">
              <span className="text-xs font-medium text-muted-foreground flex items-center justify-center gap-1.5">
                <Timer className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>{t.capture.metrics.lastDuration}</span>
              </span>
              <span 
                key={`last-${lastDurationMs}`}
                className="mt-1 block font-mono text-lg sm:text-xl font-bold tabular-nums text-foreground animate-pop"
              >
                {lastDurationMs !== null ? `${lastDurationMs.toFixed(0)} ms` : '--'}
              </span>
            </div>

            {/* Métrica 2: Más rápido */}
            <div className="rounded-xl border border-border bg-card p-3 sm:p-4 text-center shadow-sm hover:border-amber-600/40 dark:hover:border-amber-500/40 hover:-translate-y-0.5 transition-all duration-150">
              <span className="text-xs font-medium text-muted-foreground flex items-center justify-center gap-1.5">
                <Zap className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400 shrink-0" />
                <span>{t.capture.metrics.fastest}</span>
              </span>
              <span 
                key={`fastest-${fastestMs}`}
                className="mt-1 block font-mono text-lg sm:text-xl font-bold tabular-nums text-foreground animate-pop"
              >
                {fastestMs !== null ? `${fastestMs.toFixed(0)} ms` : '--'}
              </span>
            </div>

            {/* Métrica 3: Promedio */}
            <div className="rounded-xl border border-border bg-card p-3 sm:p-4 text-center shadow-sm hover:border-emerald-600/40 dark:hover:border-emerald-500/40 hover:-translate-y-0.5 transition-all duration-150">
              <span className="text-xs font-medium text-muted-foreground flex items-center justify-center gap-1.5">
                <Activity className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" />
                <span>{t.capture.metrics.average}</span>
              </span>
              <span 
                key={`avg-${avgDurationMs}`}
                className="mt-1 block font-mono text-lg sm:text-xl font-bold tabular-nums text-foreground animate-pop"
              >
                {avgDurationMs !== null ? `${avgDurationMs} ms` : '--'}
              </span>
            </div>

            {/* Botón de reinicio de línea con feedback táctil */}
            <div className="rounded-xl border border-border bg-card p-3 sm:p-4 flex items-center justify-center shadow-sm">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleManualResetAttempt();
                }}
                className="w-full h-full min-h-[40px] flex items-center justify-center gap-1.5 rounded-lg border border-border bg-secondary hover:bg-accent hover:border-primary/40 px-3 py-1.5 text-xs font-semibold text-foreground transition-all shadow-sm active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                title={t.capture.metrics.resetLineTitle}
                aria-label={t.capture.metrics.resetLineTitle}
              >
                <RotateCcw className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>{t.capture.metrics.resetLine}</span>
              </button>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-center gap-2 text-[11px] text-muted-foreground text-center">
            <Info className="h-3.5 w-3.5 text-primary shrink-0" />
            <span>{t.capture.precisionFooter}</span>
          </div>
        </div>
      </main>

      {/* Modal de Finalización al alcanzar la meta */}
      {isFinished && (
        <CompletionModal
          totalSaved={completedAttempts}
          target={session.targetAttempts}
          participantName={session.participantName}
          fastestMs={fastestMs}
          avgDurationMs={avgDurationMs}
          onMoreAttempts={() => {
            setIsFinished(false);
            focusInput();
          }}
          onHome={() => {
            sessionStorage.removeItem('keystroke_session');
            router.push('/');
          }}
        />
      )}
    </>
  );
}
