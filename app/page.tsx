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
import { TEAM_MEMBERS, getTargetAttempts } from '@/lib/keystroke';
import { Header } from '@/components/Header';
import { MobileBlocker } from '@/components/MobileBlocker';
import { useDeviceDetection } from '@/hooks/useDeviceDetection';

export default function HomePage() {
  const router = useRouter();
  const { isMobileOrTablet, isClient } = useDeviceDetection();

  const [selectedLabel, setSelectedLabel] = useState<ParticipantLabel | null>(null);
  const [customName, setCustomName] = useState('');
  const [keyboardType, setKeyboardType] = useState<KeyboardType>('laptop');
  const [nameError, setNameError] = useState<string | null>(null);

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
      setNameError('Por favor selecciona tu nombre o la opción "Otro".');
      return;
    }

    if (selectedLabel === 'Otro' && effectiveName.length < 2) {
      setNameError('Por favor escribe tu nombre (mínimo 2 letras) para continuar.');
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

      <main className="mx-auto w-full max-w-7xl 2xl:max-w-[1440px] px-6 sm:px-10 lg:px-16 py-10 sm:py-14 space-y-12 animate-fadeIn">
        
        {/* Encabezado Hero con acento primario sofisticado */}
        <section className="text-center space-y-5 pt-2">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-primary shadow-sm hover:border-primary/50 transition-colors">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <Cpu className="h-4 w-4 text-primary" />
            <span>Fase 1 • Recolección Biométrica de Dinámica de Tecleo</span>
          </div>

          {/* Título en blanco limpio con palabra clave destacada */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Autenticación por <span className="text-primary">Dinámica de Tecleo</span>
          </h1>

          <p className="mx-auto max-w-3xl text-base sm:text-lg text-muted-foreground leading-relaxed font-normal">
            Cada persona tiene un ritmo, duración de pulsación y pausas únicas al escribir. En este experimento registramos muestras de tecleo de alta precisión para entrenar una red neuronal <strong className="text-white font-semibold">Perceptrón Multicapa (MLP)</strong> capaz de identificar al usuario.
          </p>
        </section>

        {/* 3 Tarjetas con toques de color armónicos y elegantes */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Tarjeta 1: Acento Primario */}
          <div className="group rounded-2xl border border-border bg-card p-6 sm:p-7 shadow-sm hover:border-primary/40 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5 transition-all duration-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3.5 mb-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 border border-primary/30 text-primary shadow-sm group-hover:scale-110 transition-transform duration-200">
                  <Fingerprint className="h-5 w-5" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-card-foreground">¿Qué se mide?</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                El tiempo de pulsación de cada tecla (<strong className="text-white font-semibold">Hold Time</strong>) y los intervalos entre soltar una tecla y presionar la siguiente (<strong className="text-white font-semibold">Flight Time</strong>).
              </p>
            </div>
          </div>

          {/* Tarjeta 2: Acento Esmeralda */}
          <div className="group rounded-2xl border border-border bg-card p-6 sm:p-7 shadow-sm hover:border-emerald-500/40 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-500/5 transition-all duration-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3.5 mb-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shadow-sm group-hover:scale-110 transition-transform duration-200">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-card-foreground">¿Qué harás?</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Escribirás la frase fija <code className="font-mono bg-primary/10 text-primary border border-primary/30 px-2.5 py-1 rounded-md text-xs sm:text-sm font-semibold whitespace-nowrap shadow-sm">"sistema contra intrusos"</code> a tu ritmo natural de tecleo.
              </p>
            </div>
          </div>

          {/* Tarjeta 3: Acento Ámbar */}
          <div className="group rounded-2xl border border-border bg-card p-6 sm:p-7 shadow-sm hover:border-amber-500/40 hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-500/5 transition-all duration-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3.5 mb-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 shadow-sm group-hover:scale-110 transition-transform duration-200">
                  <Clock className="h-5 w-5" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-card-foreground">¿Cuánto demora?</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Aproximadamente <strong className="text-white font-semibold">2 a 3 minutos</strong> en total. Escribe con calma, sin mayúsculas y de forma continua.
              </p>
            </div>
          </div>
        </section>

        {/* Formulario de Configuración de Sesión */}
        <form 
          onSubmit={handleStart} 
          className="rounded-2xl border border-border bg-card p-6 sm:p-10 shadow-sm space-y-9"
        >
          {/* Paso 1: ¿Quién eres? */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <label className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/15 border border-primary/30 text-primary text-xs font-mono font-bold">
                  01
                </div>
                <span>¿Quién eres?</span>
              </label>
              <span className="text-xs sm:text-sm text-muted-foreground">
                Selecciona tu perfil de participante
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5 pt-1">
              {TEAM_MEMBERS.map((member) => {
                const isSelected = selectedLabel === member;
                return (
                  <button
                    key={member}
                    type="button"
                    onClick={() => handleSelectMember(member)}
                    className={`relative flex flex-col items-center justify-center rounded-xl py-4 sm:py-5 px-3 border transition-all duration-150 group cursor-pointer ${
                      isSelected
                        ? 'border-primary bg-primary/15 text-primary ring-1 ring-primary shadow-sm shadow-primary/10 scale-[1.02]'
                        : 'border-border bg-secondary/40 text-muted-foreground hover:border-primary/40 hover:bg-secondary/80 hover:text-foreground hover:scale-[1.02] active:scale-[0.98]'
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
                      Equipo (25)
                    </span>
                  </button>
                );
              })}

              {/* Botón Otro */}
              <button
                type="button"
                onClick={() => handleSelectMember('Otro')}
                className={`relative flex flex-col items-center justify-center rounded-xl py-4 sm:py-5 px-3 border transition-all duration-150 col-span-2 sm:col-span-1 group cursor-pointer ${
                  selectedLabel === 'Otro'
                    ? 'border-emerald-500 bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500 shadow-sm shadow-emerald-500/10 scale-[1.02]'
                    : 'border-border bg-secondary/40 text-muted-foreground hover:border-emerald-500/40 hover:bg-secondary/80 hover:text-foreground hover:scale-[1.02] active:scale-[0.98]'
                }`}
              >
                {selectedLabel === 'Otro' && (
                  <span className="absolute top-2 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-primary-foreground animate-pop shadow-sm">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                )}
                <span className="text-sm sm:text-base font-semibold text-foreground group-hover:text-foreground">
                  Otro
                </span>
                <span className="text-xs text-muted-foreground mt-0.5">
                  Invitado (12)
                </span>
              </button>
            </div>

            {/* Input desplegable para nombre si seleccionó 'Otro' */}
            {selectedLabel === 'Otro' && (
              <div className="pt-2 animate-fadeIn">
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Escribe tu nombre o apodo para registrar tus muestras:
                </label>
                <div className="relative max-w-md">
                  <input
                    ref={customInputRef}
                    type="text"
                    required
                    value={customName}
                    onChange={(e) => {
                      setCustomName(e.target.value);
                      if (nameError) setNameError(null);
                    }}
                    placeholder="Ej. Carlos Martínez"
                    className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring transition-shadow shadow-sm"
                    minLength={2}
                    maxLength={50}
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                    Mínimo 2 letras
                  </div>
                </div>
              </div>
            )}

            {nameError && (
              <div className="flex items-center gap-1.5 text-xs sm:text-sm text-destructive animate-fadeIn pt-1">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{nameError}</span>
              </div>
            )}
          </div>

          {/* Paso 2: Tipo de Teclado */}
          <div className="space-y-4 pt-4 border-t border-border">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <label className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/15 border border-primary/30 text-primary text-xs font-mono font-bold">
                  02
                </div>
                <span>¿Qué tipo de teclado estás usando?</span>
              </label>
              <span className="text-xs sm:text-sm text-muted-foreground">
                Selecciona la opción correspondiente
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setKeyboardType('laptop')}
                className={`flex items-center gap-4 rounded-xl p-4 sm:p-5 border text-left transition-all duration-150 cursor-pointer ${
                  keyboardType === 'laptop'
                    ? 'border-primary bg-primary/10 text-foreground ring-1 ring-primary shadow-sm scale-[1.01]'
                    : 'border-border bg-secondary/40 text-muted-foreground hover:border-primary/40 hover:bg-secondary/70 hover:text-foreground active:scale-[0.99]'
                }`}
              >
                <div className={`p-3 rounded-lg border transition-colors shrink-0 ${
                  keyboardType === 'laptop'
                    ? 'bg-primary/20 border-primary/40 text-primary'
                    : 'border-border bg-secondary text-muted-foreground'
                }`}>
                  <Laptop className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="block text-sm sm:text-base font-semibold text-foreground">Teclado de laptop</span>
                    <div className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                      keyboardType === 'laptop' ? 'border-primary bg-primary text-primary-foreground' : 'border-border'
                    }`}>
                      {keyboardType === 'laptop' && <div className="h-1.5 w-1.5 rounded-full bg-primary-foreground" />}
                    </div>
                  </div>
                  <span className="text-xs sm:text-sm text-muted-foreground">Teclas integradas en tu computadora portátil</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setKeyboardType('externo')}
                className={`flex items-center gap-4 rounded-xl p-4 sm:p-5 border text-left transition-all duration-150 cursor-pointer ${
                  keyboardType === 'externo'
                    ? 'border-primary bg-primary/10 text-foreground ring-1 ring-primary shadow-sm scale-[1.01]'
                    : 'border-border bg-secondary/40 text-muted-foreground hover:border-primary/40 hover:bg-secondary/70 hover:text-foreground active:scale-[0.99]'
                }`}
              >
                <div className={`p-3 rounded-lg border transition-colors shrink-0 ${
                  keyboardType === 'externo'
                    ? 'bg-primary/20 border-primary/40 text-primary'
                    : 'border-border bg-secondary text-muted-foreground'
                }`}>
                  <Keyboard className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="block text-sm sm:text-base font-semibold text-foreground">Teclado externo / escritorio</span>
                    <div className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                      keyboardType === 'externo' ? 'border-primary bg-primary text-primary-foreground' : 'border-border'
                    }`}>
                      {keyboardType === 'externo' && <div className="h-1.5 w-1.5 rounded-full bg-primary-foreground" />}
                    </div>
                  </div>
                  <span className="text-xs sm:text-sm text-muted-foreground">Conectado por cable USB o inalámbrico</span>
                </div>
              </button>
            </div>
          </div>

          {/* Resumen de la meta */}
          {selectedLabel && (
            <div className="rounded-xl bg-secondary/50 border border-border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fadeIn">
              <div className="flex items-center gap-2.5 text-muted-foreground">
                <Target className="h-4 w-4 text-primary shrink-0" />
                <span className="text-xs sm:text-sm">
                  Meta configurada para <strong className="text-foreground">{effectiveName || 'tu perfil'}</strong>:
                </span>
              </div>
              <div>
                <span className="rounded-lg bg-primary/10 border border-primary/30 px-3 py-1 font-mono font-bold text-xs sm:text-sm text-primary shadow-sm">
                  {getTargetAttempts(selectedLabel)} intentos requeridos
                </span>
              </div>
            </div>
          )}

          {/* Botón de inicio con sombra interactiva */}
          <button
            type="submit"
            className="group w-full h-14 flex items-center justify-center gap-2.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-base sm:text-lg font-bold shadow-md hover:shadow-lg hover:shadow-primary/25 transition-all duration-200 hover:scale-[1.006] active:scale-[0.99] cursor-pointer"
          >
            <span>Comenzar prueba de tecleo</span>
            <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1.5" />
          </button>
        </form>
      </main>
    </>
  );
}
