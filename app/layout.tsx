import type { Metadata } from 'next';
import './globals.css';
import { Providers } from '@/components/Providers';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Biometría por Dinámica de Tecleo | Fase 1: Recolección MLP',
  description: 'Herramienta de recolección biométrica de pulsaciones de teclado para entrenamiento de redes neuronales (MLP) de ciberseguridad.',
};

const themeAndLangInitScript = `
(function() {
  try {
    var theme = localStorage.getItem('biokey_theme');
    if (theme !== 'light' && theme !== 'dark') {
      theme = 'dark';
    }
    var root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
    var lang = localStorage.getItem('biokey_lang');
    if (lang === 'en' || lang === 'es') {
      root.lang = lang;
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeAndLangInitScript }} />
      </head>
      <body className="bg-background text-foreground antialiased selection:bg-primary/20 selection:text-primary">
        <Providers>
          <div className="relative min-h-screen flex flex-col justify-between">
            {/* Iluminación atmosférica sutil y adaptable al tema claro/oscuro */}
            <div className="fixed inset-0 pointer-events-none -z-10 bg-[radial-gradient(ellipse_85%_55%_at_50%_-10%,rgb(var(--primary)/0.09),transparent)] dark:bg-[radial-gradient(ellipse_85%_55%_at_50%_-10%,rgb(var(--primary)/0.11),transparent)]" />
            <div className="fixed inset-0 pointer-events-none -z-10 bg-[radial-gradient(ellipse_55%_45%_at_90%_85%,rgb(var(--primary)/0.04),transparent)]" />
            <div className="fixed inset-0 pointer-events-none -z-10 bg-[linear-gradient(to_right,rgb(var(--border)/0.45)_1px,transparent_1px),linear-gradient(to_bottom,rgb(var(--border)/0.45)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgb(var(--border)/0.25)_1px,transparent_1px),linear-gradient(to_bottom,rgb(var(--border)/0.25)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_65%,transparent_100%)]" />

            <main className="flex-1 w-full">
              {children}
            </main>

            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
