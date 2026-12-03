'use client';

import React from 'react';
import { Laptop, AlertTriangle, Monitor, Sun, Moon } from 'lucide-react';
import { useLanguage, useTheme } from '@/components/Providers';

export function MobileBlocker() {
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme, mounted } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="mobile-blocker-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-md p-4 sm:p-6 text-foreground"
    >
      <div className="relative max-w-md w-full rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-2xl text-center">
        {/* Controles compactos de idioma y tema accesibles también en móvil */}
        <div className="flex items-center justify-end gap-2 mb-4">
          <div
            role="group"
            aria-label={t.header.languageGroupLabel}
            className="inline-flex items-center rounded-lg border border-border bg-secondary/80 p-0.5"
          >
            <button
              type="button"
              onClick={() => setLanguage('es')}
              aria-pressed={language === 'es'}
              aria-label={t.header.switchToEs}
              className={`px-2 py-0.5 rounded-md text-[11px] font-mono font-bold transition-all cursor-pointer ${
                language === 'es'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              aria-label={t.header.switchToEn}
              className={`px-2 py-0.5 rounded-md text-[11px] font-mono font-bold transition-all cursor-pointer ${
                language === 'en'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? t.header.themeToLight : t.header.themeToDark}
            title={isDark ? t.header.themeToLight : t.header.themeToDark}
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-secondary text-foreground hover:border-primary/50 cursor-pointer"
          >
            {mounted && (isDark ? <Sun className="h-3.5 w-3.5 text-amber-400" /> : <Moon className="h-3.5 w-3.5 text-primary" />)}
          </button>
        </div>

        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-destructive/10 border border-destructive/30 text-destructive shadow-sm">
          <AlertTriangle className="h-7 w-7" />
        </div>

        <h2 id="mobile-blocker-title" className="text-xl font-bold tracking-tight text-foreground mb-2">
          {t.mobileBlocker.title}
        </h2>

        <p className="text-sm text-muted-foreground leading-relaxed mb-6">
          {t.mobileBlocker.descriptionBefore}
          <strong className="text-foreground font-semibold">{t.mobileBlocker.descriptionStrong}</strong>
          {t.mobileBlocker.descriptionAfter}
        </p>

        <div className="rounded-xl bg-secondary/70 border border-border p-4 text-left mb-6">
          <div className="flex items-start gap-3">
            <Monitor className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div className="text-xs text-muted-foreground">
              <p className="font-semibold text-foreground mb-1">{t.mobileBlocker.openOnTitle}</p>
              <ul className="list-disc list-inside space-y-0.5">
                <li>{t.mobileBlocker.bulletLaptop}</li>
                <li>{t.mobileBlocker.bulletDesktop}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <Laptop className="h-4 w-4 text-primary" />
          <span>{t.mobileBlocker.footer}</span>
        </div>
      </div>
    </div>
  );
}
