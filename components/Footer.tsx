'use client';

import React from 'react';
import { useLanguage } from '@/components/Providers';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="w-full border-t border-border bg-card/80 py-5 text-center text-xs text-muted-foreground backdrop-blur-md">
      <div className="max-w-[1440px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
        <span className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          <span className="text-foreground font-medium">{t.footer.lab}</span>
        </span>
        <span>{t.footer.course}</span>
      </div>
    </footer>
  );
}
