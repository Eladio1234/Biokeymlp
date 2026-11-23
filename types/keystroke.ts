export type ParticipantLabel = 'Eladio' | 'Sebastian' | 'Alisson' | 'Amaury' | 'Otro';

export type KeyboardType = 'laptop' | 'externo';

export interface RawKeyEvent {
  key: string;
  type: 'down' | 'up';
  t: number; // Milisegundos relativos a t0 con 3 decimales
}

export interface KeystrokeSamplePayload {
  label: ParticipantLabel;
  participant_name: string;
  keyboard_type: KeyboardType;
  phrase: string;
  raw_events: RawKeyEvent[];
  total_duration_ms: number;
}

export interface ParticipantSession {
  label: ParticipantLabel;
  participantName: string;
  keyboardType: KeyboardType;
  targetAttempts: number;
}

export interface KeystrokeCaptureState {
  currentText: string;
  rawEvents: RawKeyEvent[];
  startTime: number | null;
  activeKeys: Set<string>;
  downsCount: number;
  upsCount: number;
  errorFeedback: string | null;
  status: 'idle' | 'recording' | 'submitting' | 'success' | 'error';
}
