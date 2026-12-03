'use client';

import React from 'react';
import Link from 'next/link';
import { Laptop, Keyboard, ArrowLeft, ShieldCheck, Sun, Moon, Globe } from 'lucide-react';
import { ParticipantSession } from '@/types/keystroke';
import { useLanguage, useTheme } from '@/components/Providers';

interface HeaderProps {
  session?: ParticipantSession | null;
  onExit?: () => void;
}

export function Header({ session, onExit }: HeaderProps) {
  const { theme, toggleTheme, mounted } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-card/85 dark:bg-background/85 backdrop-blur-xl transition-colors">
      <div className="mx-auto flex h-16 w-full max-w-7xl 2xl:max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-10 lg:px-16">
        {/* Logo / Nombre del Proyecto */}
        <Link
          href="/"
          className="flex items-center gap-2.5 sm:gap-3.5 group shrink-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/30 text-primary group-hover:border-primary/60 group-hover:bg-primary/15 shadow-sm transition-all duration-200">
            <ShieldCheck className="h-5 w-5 transition-transform duration-200 group-hover:scale-105" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm sm:text-base font-bold tracking-tight text-foreground block leading-tight font-mono">
                BIO<span className="text-primary">KEY</span>.MLP
              </span>
              <span className="hidden xs:inline-flex sm:inline-flex rounded-full bg-primary/10 border border-primary/30 px-2 py-0.5 text-[10px] font-mono font-semibold text-primary">
                v1.0
              </span>
            </div>
            <span className="text-xs text-muted-foreground hidden md:block font-normal">
              {t.header.subtitle}
            </span>
          </div>
        </Link>

        {/* Controles derechos: Sesión (si aplica) + Selector ES/EN + Toggle de Tema */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {session && (
            <div className="flex items-center gap-2 sm:gap-3 animate-fadeIn">
              <div className="flex items-center gap-2 rounded-xl bg-card border border-border px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-xs sm:text-sm text-foreground shadow-sm hover:border-primary/40 transition-colors">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 dark:bg-emerald-400 opacity-60"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600 dark:bg-emerald-400"></span>
                </span>
                <span className="font-semibold text-foreground truncate max-w-[90px] sm:max-w-[140px] md:max-w-none">
                  {session.participantName}
                </span>
                <span className="text-muted-foreground/60 hidden sm:inline">•</span>
                <span className="hidden sm:flex items-center gap-1.5 text-muted-foreground">
                  {session.keyboardType === 'laptop' ? (
                    <>
                      <Laptop className="h-4 w-4 text-primary" />
                      <span className="hidden lg:inline font-medium">{t.header.laptop}</span>
                    </>
                  ) : (
                    <>
                      <Keyboard className="h-4 w-4 text-primary" />
                      <span className="hidden lg:inline font-medium">{t.header.external}</span>
                    </>
                  )}
                </span>
              </div>

              {onExit ? (
                <button
                  type="button"
                  onClick={onExit}
                  className="flex items-center gap-1.5 rounded-xl border border-border bg-card px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground hover:border-primary/40 hover:bg-secondary transition-all shadow-sm active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  title={t.header.switchUserTitle}
                  aria-label={t.header.switchUserTitle}
                >
                  <ArrowLeft className="h-4 w-4 text-primary shrink-0" />
                  <span className="hidden sm:inline">{t.header.switchUser}</span>
                </button>
              ) : (
                <Link
                  href="/"
                  className="flex items-center gap-1.5 rounded-xl border border-border bg-card px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground hover:border-primary/40 hover:bg-secondary transition-all shadow-sm active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  title={t.header.switchUserTitle}
                  aria-label={t.header.switchUserTitle}
                >
                  <ArrowLeft className="h-4 w-4 text-primary shrink-0" />
                  <span className="hidden sm:inline">{t.header.switchUser}</span>
                </Link>
              )}
            </div>
          )}

          {/* Selector de Idioma ES | EN */}
          <div
            role="group"
            aria-label={t.header.languageGroupLabel}
            className="inline-flex items-center rounded-xl border border-border bg-secondary/80 p-0.5 sm:p-1 shadow-sm"
          >
            <Globe className="h-3.5 w-3.5 text-muted-foreground ml-1.5 mr-1 hidden sm:block shrink-0" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLanguage('es')}
              aria-pressed={language === 'es'}
              aria-label={t.header.switchToEs}
              title={t.header.switchToEs}
              className={`px-2 sm:px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                language === 'es'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground hover:bg-card/60'
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              aria-label={t.header.switchToEn}
              title={t.header.switchToEn}
              className={`px-2 sm:px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                language === 'en'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground hover:bg-card/60'
              }`}
            >
              EN
            </button>
          </div>

          {/* Toggle de Tema Claro / Oscuro */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? t.header.themeToLight : t.header.themeToDark}
            aria-pressed={!isDark}
            title={isDark ? t.header.themeToLight : t.header.themeToDark}
            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-border bg-card text-foreground hover:border-primary/50 hover:bg-secondary transition-all shadow-sm active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {mounted ? (
              isDark ? (
                <Sun className="h-4 w-4 sm:h-[18px] sm:w-[18px] text-amber-400 transition-transform duration-200 hover:rotate-12" />
              ) : (
                <Moon className="h-4 w-4 sm:h-[18px] sm:w-[18px] text-primary transition-transform duration-200 hover:-rotate-12" />
              )
            ) : (
              <Sun className="h-4 w-4 sm:h-[18px] sm:w-[18px] text-muted-foreground opacity-60" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
