import AsyncStorage from '@react-native-async-storage/async-storage';
import { Preset, ActiveSound } from '../types/sound';

const PRESETS_KEY = '@soundscape_presets';
const PREMIUM_KEY = '@soundscape_premium';

// ─── Presets ─────────────────────────────────────────────────────────────────

export async function loadPresets(): Promise<Preset[]> {
  try {
    const raw = await AsyncStorage.getItem(PRESETS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function savePreset(name: string, sounds: ActiveSound[]): Promise<Preset> {
  const presets = await loadPresets();
  const preset: Preset = {
    id: Date.now().toString(),
    name,
    sounds,
    createdAt: Date.now(),
  };
  presets.unshift(preset);
  await AsyncStorage.setItem(PRESETS_KEY, JSON.stringify(presets));
  return preset;
}

export async function deletePreset(id: string): Promise<void> {
  const presets = await loadPresets();
  const filtered = presets.filter((p) => p.id !== id);
  await AsyncStorage.setItem(PRESETS_KEY, JSON.stringify(filtered));
}

// ─── Premium status ───────────────────────────────────────────────────────────
// In production: replace with RevenueCat or your IAP library.
// This stub allows toggling for testing.

export async function isPremiumUser(): Promise<boolean> {
  try {
    const val = await AsyncStorage.getItem(PREMIUM_KEY);
    return val === 'true';
  } catch {
    return false;
  }
}

export async function setPremium(value: boolean): Promise<void> {
  await AsyncStorage.setItem(PREMIUM_KEY, value ? 'true' : 'false');
}
