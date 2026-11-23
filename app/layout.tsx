import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Biometría por Dinámica de Tecleo | Fase 1: Recolección MLP',
  description: 'Herramienta de recolección biométrica de pulsaciones de teclado para entrenamiento de redes neuronales (MLP) de ciberseguridad.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="dark">
      <body className="bg-background text-foreground antialiased selection:bg-primary/25 selection:text-primary">
        <div className="relative min-h-screen flex flex-col justify-between">
          {/* Iluminación atmosférica sutil y elegante con el color primario del tema */}
          <div className="fixed inset-0 pointer-events-none -z-10 bg-[radial-gradient(ellipse_85%_55%_at_50%_-10%,rgb(var(--primary)/0.11),transparent)]" />
          <div className="fixed inset-0 pointer-events-none -z-10 bg-[radial-gradient(ellipse_55%_45%_at_90%_85%,rgb(var(--primary)/0.04),transparent)]" />
          <div className="fixed inset-0 pointer-events-none -z-10 bg-[linear-gradient(to_right,rgb(var(--border)/0.25)_1px,transparent_1px),linear-gradient(to_bottom,rgb(var(--border)/0.25)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_65%,transparent_100%)]" />

          <main className="flex-1 w-full">
            {children}
          </main>

          <footer className="w-full border-t border-border bg-card/60 py-5 text-center text-xs text-muted-foreground backdrop-blur-md">
            <div className="max-w-[1440px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
              <span className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                <span className="text-foreground font-medium">Laboratorio de Ciberseguridad e Inteligencia Artificial</span>
              </span>
              <span>Dinámica de Tecleo con Redes Neuronales MLP • Séptimo Semestre</span>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
