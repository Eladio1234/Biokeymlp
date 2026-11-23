'use client';

import React from 'react';
import Link from 'next/link';
import { Laptop, Keyboard, User, ArrowLeft, ShieldCheck } from 'lucide-react';
import { ParticipantSession } from '@/types/keystroke';

interface HeaderProps {
  session?: ParticipantSession | null;
  onExit?: () => void;
}

export function Header({ session, onExit }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl 2xl:max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-16">
        {/* Logo / Nombre del Proyecto con acento primario sutil */}
        <Link href="/" className="flex items-center gap-3.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/30 text-primary group-hover:border-primary/60 group-hover:bg-primary/20 shadow-sm transition-all duration-200">
            <ShieldCheck className="h-5 w-5 transition-transform duration-200 group-hover:scale-105" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base font-bold tracking-tight text-foreground block leading-tight font-mono">
                BIO<span className="text-primary">KEY</span>.MLP
              </span>
              <span className="rounded-full bg-primary/10 border border-primary/30 px-2 py-0.5 text-[10px] font-mono font-semibold text-primary">
                v1.0
              </span>
            </div>
            <span className="text-xs text-muted-foreground hidden sm:block font-normal">
              Dinámica de Tecleo • Recolección Biométrica
            </span>
          </div>
        </Link>

        {/* Info del participante en sesión */}
        {session && (
          <div className="flex items-center gap-3 sm:gap-4 animate-fadeIn">
            <div className="flex items-center gap-2.5 rounded-xl bg-card border border-border px-4 py-2 text-xs sm:text-sm text-foreground shadow-sm hover:border-primary/40 transition-colors">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              <span className="font-semibold text-foreground truncate max-w-[150px] sm:max-w-none">
                {session.participantName}
              </span>
              <span className="text-muted-foreground/40">•</span>
              <span className="flex items-center gap-1.5 text-muted-foreground">
                {session.keyboardType === 'laptop' ? (
                  <>
                    <Laptop className="h-4 w-4 text-primary" />
                    <span className="hidden md:inline font-normal">Laptop</span>
                  </>
                ) : (
                  <>
                    <Keyboard className="h-4 w-4 text-primary" />
                    <span className="hidden md:inline font-normal">Externo</span>
                  </>
                )}
              </span>
            </div>

            {onExit ? (
              <button
                onClick={onExit}
                className="flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground hover:border-primary/40 hover:bg-secondary transition-all shadow-sm active:scale-95 cursor-pointer"
                title="Cambiar usuario o volver al inicio"
              >
                <ArrowLeft className="h-4 w-4 text-primary" />
                <span>Cambiar</span>
              </button>
            ) : (
              <Link
                href="/"
                className="flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground hover:border-primary/40 hover:bg-secondary transition-all shadow-sm active:scale-95"
              >
                <ArrowLeft className="h-4 w-4 text-primary" />
                <span>Cambiar</span>
              </Link>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
