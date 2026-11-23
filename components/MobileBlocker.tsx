'use client';

import React from 'react';
import { Laptop, AlertTriangle, Monitor } from 'lucide-react';

export function MobileBlocker() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-md p-6 text-foreground">
      <div className="relative max-w-md w-full rounded-2xl border border-border bg-card p-8 shadow-2xl text-center">
        
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary border border-destructive/30 text-destructive shadow-sm">
          <AlertTriangle className="h-7 w-7" />
        </div>

        <h2 className="text-xl font-bold tracking-tight text-foreground mb-2">
          Dispositivo móvil detectado
        </h2>

        <p className="text-sm text-muted-foreground leading-relaxed mb-6">
          Este experimento de dinámica de tecleo requiere un <strong className="text-foreground">teclado físico</strong> de laptop o computadora de escritorio para registrar con precisión los tiempos de pulsación.
        </p>

        <div className="rounded-xl bg-secondary/50 border border-border p-4 text-left mb-6">
          <div className="flex items-start gap-3">
            <Monitor className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
            <div className="text-xs text-muted-foreground">
              <p className="font-semibold text-foreground mb-1">Por favor abre este enlace en:</p>
              <ul className="list-disc list-inside space-y-0.5">
                <li>Una laptop o portátil</li>
                <li>Una PC de escritorio con teclado externo</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <Laptop className="h-4 w-4" />
          <span>Fase 1: Recolección Biométrica • Laboratorio IA</span>
        </div>
      </div>
    </div>
  );
}
