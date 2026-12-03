'use client';

import React from 'react';
import { TARGET_PHRASE } from '@/lib/keystroke';
import { useLanguage } from '@/components/Providers';

interface InteractivePhraseProps {
  currentText: string;
  hasError?: boolean;
}

const WORDS = ['sistema', 'contra', 'intrusos'];

export function InteractivePhrase({ currentText, hasError = false }: InteractivePhraseProps) {
  const { t } = useLanguage();
  const currentIndex = currentText.length;
  let globalIndexCounter = 0;

  return (
    <div className="relative w-full max-w-5xl mx-auto select-none">
      {/* Contenedor principal con mayor amplitud y presencia visual */}
      <div
        className={`w-full p-5 sm:p-7 md:p-8 rounded-3xl border transition-all duration-200 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 md:gap-3 shadow-sm ${
          hasError
            ? 'border-destructive bg-destructive/10 dark:bg-destructive/15 animate-shake ring-1 ring-destructive/40 shadow-destructive/10'
            : 'border-border bg-card'
        }`}
      >
        {WORDS.map((word, wordIndex) => {
          const wordChars = word.split('');

          const wordElements = wordChars.map((char) => {
            const index = globalIndexCounter;
            globalIndexCounter += 1;

            const isTyped = index < currentIndex;
            const isCurrent = index === currentIndex;

            let stateClasses = '';
            if (isTyped) {
              // Verde funcional de acierto con alto contraste en claro y oscuro
              stateClasses =
                'text-emerald-800 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/40 border-emerald-600/50 dark:border-emerald-500/50 border-b-2 border-b-emerald-600/80 dark:border-b-emerald-400/70 font-bold shadow-sm shadow-emerald-900/10 dark:shadow-emerald-950/30 animate-keyHit';
            } else if (isCurrent) {
              // Tecla activa actual con halo primario y cursor inferior
              stateClasses =
                'text-primary bg-primary/15 border-primary border-b-2 ring-2 ring-primary/40 font-extrabold scale-105 shadow-md shadow-primary/20';
            } else {
              // Teclas pendientes con contraste nítido en ambos temas
              stateClasses =
                'text-foreground bg-secondary/90 dark:bg-secondary/70 border-border border-b-2 border-b-border font-semibold';
            }

            return (
              <div
                key={index}
                className={`relative flex items-center justify-center w-9 h-12 sm:w-10 sm:h-13 md:w-11 md:h-14 flex-shrink-0 rounded-xl border text-lg sm:text-xl md:text-2xl font-mono transition-all duration-100 ${stateClasses}`}
              >
                <span>{char}</span>

                {/* Cursor indicador debajo de la tecla activa */}
                {isCurrent && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-5 sm:w-6 h-0.5 sm:h-1 bg-primary rounded-full animate-pulse shadow-sm shadow-primary" />
                )}
              </div>
            );
          });

          // Barra espaciadora entre palabras
          let spaceElement = null;
          if (wordIndex < WORDS.length - 1) {
            const spaceIndex = globalIndexCounter;
            globalIndexCounter += 1;

            const isSpaceTyped = spaceIndex < currentIndex;
            const isSpaceCurrent = spaceIndex === currentIndex;

            let spaceStateClasses = '';
            if (isSpaceTyped) {
              spaceStateClasses =
                'text-emerald-800 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/30 border-emerald-600/50 dark:border-emerald-500/40 border-b-2 border-b-emerald-600/80 dark:border-b-emerald-400/60 shadow-sm animate-keyHit';
            } else if (isSpaceCurrent) {
              spaceStateClasses =
                'text-primary bg-primary/15 border-primary border-b-2 ring-2 ring-primary/40 scale-105 shadow-md shadow-primary/20';
            } else {
              spaceStateClasses =
                'text-muted-foreground bg-secondary/90 dark:bg-secondary/70 border-border border-b-2 border-b-border';
            }

            spaceElement = (
              <div
                key={`space-${wordIndex}`}
                className={`relative flex items-center justify-center w-10 h-12 sm:w-11 sm:h-13 md:w-13 md:h-14 flex-shrink-0 rounded-xl border text-xs sm:text-sm font-sans uppercase font-semibold transition-all duration-100 ${spaceStateClasses}`}
                title={t.phrase.spacebarTitle}
                aria-label={t.phrase.spacebarTitle}
              >
                <span>␣</span>
                {isSpaceCurrent && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-5 sm:w-6 h-0.5 sm:h-1 bg-primary rounded-full animate-pulse shadow-sm shadow-primary" />
                )}
              </div>
            );
          }

          return (
            <div key={word} className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
              <div className="flex items-center gap-1 sm:gap-1.5 flex-shrink-0">
                {wordElements}
              </div>
              {spaceElement}
            </div>
          );
        })}
      </div>

      {/* Indicador inferior */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 pt-3 text-xs sm:text-sm text-muted-foreground">
        <span className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-primary animate-pulse shrink-0" />
          <span>{t.phrase.hint}</span>
        </span>
        <div className="font-mono text-xs sm:text-sm shrink-0">
          <span className="text-primary font-bold">{currentIndex}</span>
          <span className="text-muted-foreground"> / {TARGET_PHRASE.length} {t.phrase.charsLabel}</span>
        </div>
      </div>
    </div>
  );
}
