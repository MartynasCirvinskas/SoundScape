export type SoundId =
  | 'rain'
  | 'cafe'
  | 'whitenoise'
  | 'forest'
  | 'fireplace'
  | 'ocean'
  | 'thunder'
  | 'library'
  | 'wind'
  | 'river'
  | 'crickets'
  | 'fan'
  | 'pinknoise'
  | 'brownnoise'
  | 'train'
  | 'city';

export interface SoundDef {
  id: SoundId;
  label: string;
  emoji: string;
  file: any; // require(...) asset
  isPremium: boolean;
  category: 'nature' | 'indoor' | 'noise' | 'urban';
}

export interface ActiveSound {
  id: SoundId;
  volume: number; // 0.0 – 1.0
}

export interface Preset {
  id: string;
  name: string;
  sounds: ActiveSound[];
  createdAt: number;
}

export interface SleepTimerState {
  enabled: boolean;
  remainingMs: number;
  totalMs: number;
}
