'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Laptop, 
  Keyboard, 
  ArrowRight, 
  Clock, 
  Fingerprint, 
  ShieldCheck, 
  Check, 
  Target, 
  AlertCircle,
  Cpu
} from 'lucide-react';
import { ParticipantLabel, KeyboardType, ParticipantSession } from '@/types/keystroke';
import { TEAM_MEMBERS, TARGET_PHRASE, getTargetAttempts } from '@/lib/keystroke';
import { Header } from '@/components/Header';
import { MobileBlocker } from '@/components/MobileBlocker';
import { useDeviceDetection } from '@/hooks/useDeviceDetection';
import { useLanguage } from '@/components/Providers';

type NameErrorType = 'selectProfile' | 'minChars' | null;

export default function HomePage() {
  const router = useRouter();
  const { isMobileOrTablet, isClient } = useDeviceDetection();
  const { t } = useLanguage();

  const [selectedLabel, setSelectedLabel] = useState<ParticipantLabel | null>(null);
  const [customName, setCustomName] = useState('');
  const [keyboardType, setKeyboardType] = useState<KeyboardType>('laptop');
  const [nameError, setNameError] = useState<NameErrorType>(null);

  const customInputRef = useRef<HTMLInputElement | null>(null);

  // Autoenfoque al seleccionar 'Otro'
  useEffect(() => {
    if (selectedLabel === 'Otro') {
      const timer = setTimeout(() => {
        customInputRef.current?.focus();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [selectedLabel]);

  // Determinar nombre efectivo del participante
  const effectiveName = selectedLabel === 'Otro' 
    ? customName.trim() 
    : (selectedLabel || '');

  const handleSelectMember = (member: ParticipantLabel) => {
    setSelectedLabel(member);
    setNameError(null);
    if (member !== 'Otro') {
      setCustomName(member);
    } else {
      setCustomName('');
    }
  };

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedLabel) {
      setNameError('selectProfile');
      return;
    }

    if (selectedLabel === 'Otro' && effectiveName.length < 2) {
      setNameError('minChars');
      customInputRef.current?.focus();
      return;
    }

    const session: ParticipantSession = {
      label: selectedLabel,
      participantName: effectiveName,
      keyboardType,
      targetAttempts: getTargetAttempts(selectedLabel),
    };

    if (typeof window !== 'undefined') {
      sessionStorage.setItem('keystroke_session', JSON.stringify(session));
    }

    router.push('/captura');
  };

  return (
    <>
      {isClient && isMobileOrTablet && <MobileBlocker />}

      <Header />

      <main className="mx-auto w-full max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-10 lg:px-16 py-10 sm:py-14 space-y-12 animate-fadeIn">
        
        {/* Encabezado Hero con acento primario */}
        <section className="text-center space-y-5 pt-2">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-primary shadow-sm hover:border-primary/50 transition-colors">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <Cpu className="h-4 w-4 text-primary shrink-0" />
            <span>{t.home.badge}</span>
          </div>

          {/* Título con alto contraste en claro y oscuro */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-foreground leading-tight">
            {t.home.titlePrefix}
            <span className="text-primary">{t.home.titleHighlight}</span>
          </h1>

          <p className="mx-auto max-w-3xl text-base sm:text-lg text-muted-foreground leading-relaxed font-normal">
            {t.home.subtitleBefore}
            <strong className="text-foreground font-semibold">{t.home.subtitleStrong}</strong>
            {t.home.subtitleAfter}
          </p>
        </section>

        {/* 3 Tarjetas con toques de color armónicos y contraste WCAG AA */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Tarjeta 1: Acento Primario */}
          <div className="group rounded-2xl border border-border bg-card p-6 sm:p-7 shadow-sm hover:border-primary/40 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5 transition-all duration-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3.5 mb-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 border border-primary/30 text-primary shadow-sm group-hover:scale-110 transition-transform duration-200 shrink-0">
                  <Fingerprint className="h-5 w-5" />
                </div>
                <h2 className="text-base sm:text-lg font-bold text-card-foreground">{t.home.cards.measuredTitle}</h2>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t.home.cards.measuredBefore}
                <strong className="text-foreground font-semibold">{t.home.cards.measuredHold}</strong>
                {t.home.cards.measuredMiddle}
                <strong className="text-foreground font-semibold">{t.home.cards.measuredFlight}</strong>
                {t.home.cards.measuredAfter}
              </p>
            </div>
          </div>

          {/* Tarjeta 2: Acento Esmeralda */}
          <div className="group rounded-2xl border border-border bg-card p-6 sm:p-7 shadow-sm hover:border-emerald-600/40 dark:hover:border-emerald-500/40 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-500/5 transition-all duration-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3.5 mb-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-600/30 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-400 shadow-sm group-hover:scale-110 transition-transform duration-200 shrink-0">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h2 className="text-base sm:text-lg font-bold text-card-foreground">{t.home.cards.taskTitle}</h2>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t.home.cards.taskBefore}
                <code className="font-mono bg-primary/10 text-primary border border-primary/30 px-2.5 py-1 rounded-md text-xs sm:text-sm font-semibold whitespace-nowrap shadow-sm">
                  &quot;{TARGET_PHRASE}&quot;
                </code>
                {t.home.cards.taskAfter}
              </p>
            </div>
          </div>

          {/* Tarjeta 3: Acento Ámbar */}
          <div className="group rounded-2xl border border-border bg-card p-6 sm:p-7 shadow-sm hover:border-amber-600/40 dark:hover:border-amber-500/40 hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-500/5 transition-all duration-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3.5 mb-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 border border-amber-600/30 dark:border-amber-500/30 text-amber-700 dark:text-amber-400 shadow-sm group-hover:scale-110 transition-transform duration-200 shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <h2 className="text-base sm:text-lg font-bold text-card-foreground">{t.home.cards.durationTitle}</h2>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t.home.cards.durationBefore}
                <strong className="text-foreground font-semibold">{t.home.cards.durationStrong}</strong>
                {t.home.cards.durationAfter}
              </p>
            </div>
          </div>
        </section>

        {/* Formulario de Configuración de Sesión */}
        <form 
          onSubmit={handleStart} 
          noValidate
          className="rounded-2xl border border-border bg-card p-6 sm:p-10 shadow-sm space-y-9"
        >
          {/* Paso 1: ¿Quién eres? */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <div className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/15 border border-primary/30 text-primary text-xs font-mono font-bold shrink-0">
                  01
                </div>
                <span>{t.home.step1Title}</span>
              </div>
              <span className="text-xs sm:text-sm text-muted-foreground">
                {t.home.step1Hint}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5 pt-1">
              {TEAM_MEMBERS.map((member) => {
                const isSelected = selectedLabel === member;
                return (
                  <button
                    key={member}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectMember(member)}
                    className={`relative flex flex-col items-center justify-center rounded-xl py-4 sm:py-5 px-3 border transition-all duration-150 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card ${
                      isSelected
                        ? 'border-primary bg-primary/12 text-primary ring-1 ring-primary shadow-sm shadow-primary/10 scale-[1.02]'
                        : 'border-border bg-secondary/60 dark:bg-secondary/40 text-muted-foreground hover:border-primary/40 hover:bg-secondary hover:text-foreground hover:scale-[1.02] active:scale-[0.98]'
                    }`}
                  >
                    {isSelected && (
                      <span className="absolute top-2 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-primary-foreground animate-pop shadow-sm">
                        <Check className="h-3 w-3 stroke-[3]" />
                      </span>
                    )}
                    <span className="text-sm sm:text-base font-semibold text-foreground group-hover:text-foreground">
                      {member}
                    </span>
                    <span className="text-xs text-muted-foreground mt-0.5">
                      {t.home.teamBadge(25)}
                    </span>
                  </button>
                );
              })}

              {/* Botón Otro / Other */}
              <button
                type="button"
                aria-pressed={selectedLabel === 'Otro'}
                onClick={() => handleSelectMember('Otro')}
                className={`relative flex flex-col items-center justify-center rounded-xl py-4 sm:py-5 px-3 border transition-all duration-150 col-span-2 sm:col-span-1 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card ${
                  selectedLabel === 'Otro'
                    ? 'border-emerald-600 dark:border-emerald-500 bg-emerald-500/12 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 ring-1 ring-emerald-600 dark:ring-emerald-500 shadow-sm shadow-emerald-500/10 scale-[1.02]'
                    : 'border-border bg-secondary/60 dark:bg-secondary/40 text-muted-foreground hover:border-emerald-600/40 dark:hover:border-emerald-500/40 hover:bg-secondary hover:text-foreground hover:scale-[1.02] active:scale-[0.98]'
                }`}
              >
                {selectedLabel === 'Otro' && (
                  <span className="absolute top-2 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-600 dark:bg-emerald-500 text-white animate-pop shadow-sm">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                )}
                <span className="text-sm sm:text-base font-semibold text-foreground group-hover:text-foreground">
                  {t.home.otherLabel}
                </span>
                <span className="text-xs text-muted-foreground mt-0.5">
                  {t.home.guestBadge(12)}
                </span>
              </button>
            </div>

            {/* Input desplegable para nombre si seleccionó 'Otro' */}
            {selectedLabel === 'Otro' && (
              <div className="pt-2 animate-fadeIn">
                <label htmlFor="custom-participant-name" className="block text-sm font-medium text-foreground mb-1.5">
                  {t.home.customNameLabel}
                </label>
                <div className="relative max-w-md">
                  <input
                    id="custom-participant-name"
                    ref={customInputRef}
                    type="text"
                    required
                    value={customName}
                    onChange={(e) => {
                      setCustomName(e.target.value);
                      if (nameError) setNameError(null);
                    }}
                    placeholder={t.home.customNamePlaceholder}
                    className="w-full rounded-xl border border-input bg-background px-4 pr-28 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/40 transition-shadow shadow-sm"
                    minLength={2}
                    maxLength={50}
                  />
                  <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground font-medium">
                    {t.home.customNameMin}
                  </div>
                </div>
              </div>
            )}

            {nameError && (
              <div role="alert" className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-destructive animate-fadeIn pt-1">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{t.home.errors[nameError]}</span>
              </div>
            )}
          </div>

          {/* Paso 2: Tipo de Teclado */}
          <div className="space-y-4 pt-4 border-t border-border">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <div className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/15 border border-primary/30 text-primary text-xs font-mono font-bold shrink-0">
                  02
                </div>
                <span>{t.home.step2Title}</span>
              </div>
              <span className="text-xs sm:text-sm text-muted-foreground">
                {t.home.step2Hint}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                aria-pressed={keyboardType === 'laptop'}
                onClick={() => setKeyboardType('laptop')}
                className={`flex items-center gap-4 rounded-xl p-4 sm:p-5 border text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card ${
                  keyboardType === 'laptop'
                    ? 'border-primary bg-primary/10 text-foreground ring-1 ring-primary shadow-sm scale-[1.01]'
                    : 'border-border bg-secondary/60 dark:bg-secondary/40 text-muted-foreground hover:border-primary/40 hover:bg-secondary hover:text-foreground active:scale-[0.99]'
                }`}
              >
                <div className={`p-3 rounded-lg border transition-colors shrink-0 ${
                  keyboardType === 'laptop'
                    ? 'bg-primary/15 border-primary/40 text-primary'
                    : 'border-border bg-card dark:bg-secondary text-muted-foreground'
                }`}>
                  <Laptop className="h-6 w-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="block text-sm sm:text-base font-semibold text-foreground">{t.home.laptopTitle}</span>
                    <div className={`h-4 w-4 rounded-full border flex items-center justify-center shrink-0 ${
                      keyboardType === 'laptop' ? 'border-primary bg-primary text-primary-foreground' : 'border-muted-foreground/50'
                    }`}>
                      {keyboardType === 'laptop' && <div className="h-1.5 w-1.5 rounded-full bg-primary-foreground" />}
                    </div>
                  </div>
                  <span className="text-xs sm:text-sm text-muted-foreground block">{t.home.laptopDesc}</span>
                </div>
              </button>

              <button
                type="button"
                aria-pressed={keyboardType === 'externo'}
                onClick={() => setKeyboardType('externo')}
                className={`flex items-center gap-4 rounded-xl p-4 sm:p-5 border text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card ${
                  keyboardType === 'externo'
                    ? 'border-primary bg-primary/10 text-foreground ring-1 ring-primary shadow-sm scale-[1.01]'
                    : 'border-border bg-secondary/60 dark:bg-secondary/40 text-muted-foreground hover:border-primary/40 hover:bg-secondary hover:text-foreground active:scale-[0.99]'
                }`}
              >
                <div className={`p-3 rounded-lg border transition-colors shrink-0 ${
                  keyboardType === 'externo'
                    ? 'bg-primary/15 border-primary/40 text-primary'
                    : 'border-border bg-card dark:bg-secondary text-muted-foreground'
                }`}>
                  <Keyboard className="h-6 w-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="block text-sm sm:text-base font-semibold text-foreground">{t.home.externalTitle}</span>
                    <div className={`h-4 w-4 rounded-full border flex items-center justify-center shrink-0 ${
                      keyboardType === 'externo' ? 'border-primary bg-primary text-primary-foreground' : 'border-muted-foreground/50'
                    }`}>
                      {keyboardType === 'externo' && <div className="h-1.5 w-1.5 rounded-full bg-primary-foreground" />}
                    </div>
                  </div>
                  <span className="text-xs sm:text-sm text-muted-foreground block">{t.home.externalDesc}</span>
                </div>
              </button>
            </div>
          </div>

          {/* Resumen de la meta */}
          {selectedLabel && (
            <div className="rounded-xl bg-secondary/70 dark:bg-secondary/50 border border-border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fadeIn">
              <div className="flex items-center gap-2.5 text-muted-foreground">
                <Target className="h-4 w-4 text-primary shrink-0" />
                <span className="text-xs sm:text-sm">
                  {t.home.goalPrefix}{' '}
                  <strong className="text-foreground">{effectiveName || t.home.goalFallbackName}</strong>:
                </span>
              </div>
              <div className="shrink-0">
                <span className="inline-block rounded-lg bg-primary/10 border border-primary/30 px-3 py-1 font-mono font-bold text-xs sm:text-sm text-primary shadow-sm whitespace-nowrap">
                  {t.home.attemptsRequired(getTargetAttempts(selectedLabel))}
                </span>
              </div>
            </div>
          )}

          {/* Botón de inicio con sombra interactiva */}
          <button
            type="submit"
            className="group w-full h-14 flex items-center justify-center gap-2.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-base sm:text-lg font-bold shadow-md hover:shadow-lg hover:shadow-primary/25 transition-all duration-200 hover:scale-[1.006] active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
          >
            <span>{t.home.startButton}</span>
            <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1.5 shrink-0" />
          </button>
        </form>
      </main>
    </>
  );
}
