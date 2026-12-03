import { ParticipantLabel, RawKeyEvent } from '@/types/keystroke';

/**
 * Frase objetivo exacta para la recolección biométrica de la Fase 1.
 * Longitud: 23 caracteres en minúsculas.
 */
export const TARGET_PHRASE = 'sistema contra intrusos';

/**
 * Mínimo de eventos requeridos: 23 'down' + 23 'up' = 46 eventos
 */
export const MIN_RAW_EVENTS = TARGET_PHRASE.length * 2; // 46

export const TEAM_MEMBERS: ParticipantLabel[] = ['Eladio', 'Sebastian', 'Alisson', 'Amaury'];

/**
 * Determina el objetivo de intentos según el tipo de participante.
 * Integrantes: 25 intentos
 * Otros: 12 intentos
 */
export function getTargetAttempts(label: ParticipantLabel): number {
  return label === 'Otro' ? 12 : 25;
}

/**
 * Lista de teclas modificadoras o de navegación que no forman parte del texto
 * y que no deben alterar la captura si se presionan accidentalmente.
 */
export const MODIFIER_KEYS_TO_IGNORE = new Set([
  'Shift',
  'Control',
  'Alt',
  'AltGraph',
  'Meta',
  'CapsLock',
  'NumLock',
  'ScrollLock',
  'ContextMenu',
  'Escape',
  'ArrowLeft',
  'ArrowRight',
  'ArrowUp',
  'ArrowDown',
  'Home',
  'End',
  'PageUp',
  'PageDown',
  'Insert',
  'Tab',
]);

/**
 * Clase para administrar el estado de un intento de captura de tecleo.
 * Encapsula la lógica de tiempo relativo, conteo de downs/ups,
 * manejo de rollover de teclas y descarte instantáneo ante errores.
 */
export class KeystrokeRecorder {
  private targetPhrase: string;
  private t0: number | null = null;
  private events: RawKeyEvent[] = [];
  private typedChars: string[] = [];
  // Registra las teclas activas actualmente presionadas ('down') que aún no han emitido 'up'
  private pressedDownCount = 0;
  private totalDownCount = 0;
  private totalUpCount = 0;

  constructor(targetPhrase: string = TARGET_PHRASE) {
    this.targetPhrase = targetPhrase;
  }

  public reset(): void {
    this.t0 = null;
    this.events = [];
    this.typedChars = [];
    this.pressedDownCount = 0;
    this.totalDownCount = 0;
    this.totalUpCount = 0;
  }

  public getCurrentText(): string {
    return this.typedChars.join('');
  }

  public getEvents(): RawKeyEvent[] {
    return [...this.events];
  }

  public getTotalDowns(): number {
    return this.totalDownCount;
  }

  public getTotalUps(): number {
    return this.totalUpCount;
  }

  public getPressedDownCount(): number {
    return this.pressedDownCount;
  }

  /**
   * Procesa un evento 'keydown'.
   * Retorna un objeto con el estado resultante:
   * - action: 'continue' | 'error' | 'ignored'
   * - reason?: mensaje amigable en caso de error
   */
  public handleKeyDown(event: KeyboardEvent): {
    action: 'continue' | 'error' | 'ignored';
    reason?: string;
    errorCode?: 'backspace' | 'enter' | 'mismatch';
    expectedChar?: string;
    actualChar?: string;
  } {
    // 1. Filtrar eventos repetidos por autorepeat del teclado al mantener presionado
    if (event.repeat) {
      return { action: 'ignored' };
    }

    const key = event.key;

    // 2. Si es una tecla modificadora suelta sin carácter, la ignoramos para no contaminar
    if (MODIFIER_KEYS_TO_IGNORE.has(key)) {
      return { action: 'ignored' };
    }

    // 3. Si el usuario presiona Backspace, Enter u otra tecla no deseada
    if (key === 'Backspace') {
      this.reset();
      return {
        action: 'error',
        errorCode: 'backspace',
        reason: 'No se permite borrar. Escribe la frase de forma continua.',
      };
    }

    if (key === 'Enter') {
      // El intento se completa automáticamente sin Enter; si presiona Enter es inválido
      this.reset();
      return {
        action: 'error',
        errorCode: 'enter',
        reason: 'No es necesario presionar Enter. La captura se completa sola.',
      };
    }

    // 4. Teclas que generan caracteres (longitud 1)
    if (key.length !== 1) {
      // Tecla de función (F1-F12, etc.) ignorada
      return { action: 'ignored' };
    }

    // 5. Validar si coincide con el siguiente carácter esperado de la frase
    const currentIndex = this.typedChars.length;
    const expectedChar = this.targetPhrase[currentIndex];

    if (key !== expectedChar) {
      this.reset();
      return {
        action: 'error',
        errorCode: 'mismatch',
        expectedChar,
        actualChar: key,
        reason: `Tecla incorrecta. Se esperaba "${expectedChar === ' ' ? 'espacio' : expectedChar}" pero pulsaste "${key}".`,
      };
    }

    // 6. El carácter es correcto: Inicializar t0 en el primer keydown válido
    const now = performance.now();
    if (this.t0 === null) {
      this.t0 = now;
    }

    const relativeTime = Number((now - this.t0).toFixed(3));

    // Registrar evento down
    this.events.push({
      key,
      type: 'down',
      t: relativeTime,
    });

    this.typedChars.push(key);
    this.pressedDownCount += 1;
    this.totalDownCount += 1;

    return { action: 'continue' };
  }

  /**
   * Procesa un evento 'keyup'.
   * Retorna si el intento acaba de completarse (frase completa y rollover finalizado).
   */
  public handleKeyUp(event: KeyboardEvent): {
    action: 'continue' | 'complete' | 'ignored';
    totalDurationMs?: number;
    events?: RawKeyEvent[];
  } {
    const key = event.key;

    if (MODIFIER_KEYS_TO_IGNORE.has(key)) {
      return { action: 'ignored' };
    }

    // Si aún no inició la captura válida
    if (this.t0 === null) {
      return { action: 'ignored' };
    }

    const now = performance.now();
    const relativeTime = Number((now - this.t0).toFixed(3));

    // Registrar evento up
    this.events.push({
      key,
      type: 'up',
      t: relativeTime,
    });

    this.pressedDownCount = Math.max(0, this.pressedDownCount - 1);
    this.totalUpCount += 1;

    // Verificar condición de completado:
    // 1. El texto tipeado coincide exactamente con TARGET_PHRASE (23 chars).
    // 2. Se han liberado todas las teclas presionadas (pressedDownCount === 0).
    // 3. Tenemos al menos 46 eventos (23 downs + 23 ups).
    const isTextComplete = this.typedChars.join('') === this.targetPhrase;
    const isRolloverFinished = this.pressedDownCount === 0;
    const hasMinEvents = this.events.length >= MIN_RAW_EVENTS && this.totalDownCount === this.totalUpCount;

    if (isTextComplete && isRolloverFinished && hasMinEvents) {
      const totalDuration = this.events[this.events.length - 1].t;
      const completedEvents = [...this.events];
      this.reset();
      return {
        action: 'complete',
        totalDurationMs: totalDuration,
        events: completedEvents,
      };
    }

    return { action: 'continue' };
  }
}
