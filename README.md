# Biometría por Dinámica de Tecleo - Fase 1 (Recolección de Datos)

Aplicación web modular construida con **Next.js (App Router)**, **TypeScript** y **Tailwind CSS**, diseñada para recolectar muestras biométricas de dinámica de tecleo (*Keystroke Dynamics*) con alta precisión temporal y almacenarlas directamente en **Supabase**.

Esta recolección corresponde a la **Fase 1** del proyecto de Inteligencia Artificial (Séptimo Semestre). En fases posteriores, estos datos alimentarán una red neuronal de tipo **Perceptrón Multicapa (MLP)** para clasificación y autenticación biométrica de usuarios en tiempo real.

---

## 1. Stack Tecnológico

- **Framework:** Next.js 15 (App Router)
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS con componentes minimalistas inspirados en shadcn/ui y estética de laboratorio/ciberseguridad
- **Base de Datos:** `@supabase/supabase-js` (Conexión directa desde cliente con clave anónima)
- **Iconografía:** `lucide-react`

---

## 2. Estructura del Proyecto

```text
├── app/
│   ├── layout.tsx             # Layout raíz con configuración de tema y metadatos
│   ├── page.tsx               # Pantalla de inicio (identificación y configuración)
│   ├── globals.css            # Tokens de diseño y estilos globales
│   └── captura/
│       └── page.tsx           # Pantalla de captura interactiva y retroalimentación
├── components/
│   ├── CompletionModal.tsx    # Modal de finalización al alcanzar la meta
│   ├── Header.tsx             # Barra superior con estado del participante
│   ├── InteractivePhrase.tsx  # Visualizador de la frase objetivo con cursor reactivo
│   ├── MobileBlocker.tsx      # Bloqueador para dispositivos móviles/tablets
│   └── ProgressBar.tsx        # Barra de progreso de la sesión
├── hooks/
│   └── useDeviceDetection.ts  # Detección de dispositivos sin teclado físico
├── lib/
│   ├── keystroke.ts           # Motor de captura, tiempos relativos y validación
│   ├── supabase.ts            # Cliente de Supabase e inserción sin .select()
│   └── utils.ts               # Utilidades de clases (clsx + tailwind-merge)
├── types/
│   └── keystroke.ts           # Definiciones de tipos e interfaces de datos
├── .env.example               # Plantilla de variables de entorno
├── .gitignore                 # Configuración de archivos ignorados
├── next.config.ts             # Configuración de Next.js
├── tailwind.config.ts         # Configuración del sistema de diseño Tailwind
├── tsconfig.json              # Configuración del compilador TypeScript
└── README.md                  # Documentación del proyecto
```

---

## 3. Instalación y Ejecución Local

### Prerrequisitos
- Node.js 18.18 o superior (recomendado 20+)
- Gestor de paquetes `npm`, `yarn` o `pnpm`

### Pasos
1. Clonar o ubicarse en el directorio del proyecto:
   ```bash
   cd Proyecto_mlp
   ```

2. Instalar dependencias:
   ```bash
   npm install
   ```

3. Configurar variables de entorno (ver siguiente sección):
   ```bash
   cp .env.example .env.local
   ```

4. Ejecutar el servidor de desarrollo:
   ```bash
   npm run dev
   ```

5. Abrir en el navegador (desde laptop o PC con teclado físico):
   ```
   http://localhost:3000
   ```

---

## 4. Variables de Entorno

Crea un archivo `.env.local` en la raíz del proyecto basándote en `.env.example`:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key-aqui
```

### ¿Dónde obtener estos valores en Supabase?
1. Inicia sesión en [Supabase Dashboard](https://supabase.com/dashboard).
2. Selecciona tu proyecto.
3. Ve a **Project Settings** (icono de engranaje) -> **API**.
4. Copia:
   - **Project URL** para `NEXT_PUBLIC_SUPABASE_URL`.
   - **Project API keys -> `anon` `public`** para `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

---

## 5. Esquema de Base de Datos y Regla RLS

La tabla en Supabase debe llamarse `public.keystroke_samples`:

| Columna | Tipo de Dato | Restricción / Descripción |
|---|---|---|
| `id` | `uuid` | Llave primaria (default `gen_random_uuid()`) |
| `created_at` | `timestamptz` | Default `now()` |
| `label` | `text` | `'Eladio'` \| `'Sebastian'` \| `'Alisson'` \| `'Amaury'` \| `'Otro'` |
| `participant_name` | `text` | Nombre del participante (mínimo 2 caracteres) |
| `keyboard_type` | `text` | `'laptop'` \| `'externo'` |
| `phrase` | `text` | Valor constante: `'sistema contra intrusos'` |
| `raw_events` | `jsonb` | Arreglo de `{ key, type: 'down' \| 'up', t }` (mín. 46 eventos) |
| `total_duration_ms` | `double precision`| Duración total del intento (> 0) |

### Política de Seguridad de Nivel de Fila (RLS)
> **REGLA CRÍTICA:** La tabla tiene configurada únicamente una política de **`INSERT`** para el rol `anon`, sin permiso de lectura (`SELECT`).
> 
> En el cliente (`lib/supabase.ts`), las inserciones se realizan con:
> ```ts
> await supabase.from('keystroke_samples').insert(payload);
> ```
> **Nunca encadenar `.select()`** al final del insert, ya que Supabase intentará leer el registro retornado y fallará con error 401 / 42501 (*Permission Denied*).

---

## 6. Reglas Técnicas de Captura Biométrica (`lib/keystroke.ts`)

1. **Frase Objetivo:** `"sistema contra intrusos"` (23 caracteres en minúsculas).
2. **Precisión Temporal:** Se utiliza `performance.now()` del navegador. El primer `keydown` válido establece el origen `t0`, y todos los eventos subsecuentes se registran como milisegundos relativos con 3 decimales (`(performance.now() - t0).toFixed(3)`).
3. **Filtrado de Ruido:**
   - Se ignora cualquier pulsación repetida por el sistema operativo (`event.repeat === true`).
   - El área de escritura deshabilita `paste`, `drop`, `autoComplete`, `autoCorrect`, `autoCapitalize` y `spellCheck`.
   - Se ignoran teclas de control independientes (`Shift`, `Control`, `Alt`, `CapsLock`, flechas de navegación, etc.).
4. **Cero Errores (Intentos Limpios):**
   - Si el usuario presiona `Backspace` o teclea una letra que no coincide con el carácter esperado, el intento se cancela de inmediato, se reinicia el búfer y se muestra una indicación visual de corrección. No se registran intentos erróneos.
5. **Cierre Automático con Manejo de Rollover (Sin `Enter`):**
   - La prueba no requiere pulsar `Enter`.
   - El sistema monitorea el conteo de teclas presionadas (`down`) y liberadas (`up`). Una vez alcanzados los 23 caracteres y cuando la última tecla presionada ha emitido su correspondiente `keyup` (garantizando un mínimo de 46 eventos limpios), la muestra se envía automáticamente en segundo plano.

---

## 7. Despliegue en Producción

### Despliegue en Vercel (Recomendado)
1. Sube tu código a un repositorio de GitHub / GitLab.
2. Importa el repositorio en [Vercel](https://vercel.com).
3. En la pestaña de configuración del proyecto (**Environment Variables**), agrega:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Haz clic en **Deploy**.

### Despliegue en Netlify
1. Conecta el repositorio en [Netlify](https://netlify.com).
2. Configura el comando de compilación como `npm run build` y el directorio de publicación como `.next`.
3. En **Site configuration -> Environment variables**, agrega `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Lanza el despliegue.
