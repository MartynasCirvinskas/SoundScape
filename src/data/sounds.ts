import { SoundDef } from '../types/sound';

// ─────────────────────────────────────────────────────────────────────────────
// Sound definitions
//
// FREE (6): rain, cafe, whitenoise, forest, fireplace, ocean
// PREMIUM (10): thunder, library, wind, river, crickets, fan,
//               pinknoise, brownnoise, train, city
//
// Add your royalty-free MP3/OGG files to assets/sounds/ and replace
// the require() paths below. Good sources:
//   • https://freesound.org  (CC0 / CC-BY)
//   • https://pixabay.com/sound-effects/
//   • https://mynoise.net  (some CC)
// ─────────────────────────────────────────────────────────────────────────────

export const SOUNDS: SoundDef[] = [
  // ── FREE ──────────────────────────────────────────────────────────────────
  {
    id: 'rain',
    label: 'Rain',
    emoji: '🌧️',
    file: require('../../assets/sounds/rain.mp3'),
    isPremium: false,
    category: 'nature',
  },
  {
    id: 'cafe',
    label: 'Café',
    emoji: '☕',
    file: require('../../assets/sounds/cafe.mp3'),
    isPremium: false,
    category: 'indoor',
  },
  {
    id: 'whitenoise',
    label: 'White Noise',
    emoji: '〰️',
    file: require('../../assets/sounds/whitenoise.mp3'),
    isPremium: false,
    category: 'noise',
  },
  {
    id: 'forest',
    label: 'Forest',
    emoji: '🌲',
    file: require('../../assets/sounds/forest.mp3'),
    isPremium: false,
    category: 'nature',
  },
  {
    id: 'fireplace',
    label: 'Fireplace',
    emoji: '🔥',
    file: require('../../assets/sounds/fireplace.mp3'),
    isPremium: false,
    category: 'indoor',
  },
  {
    id: 'ocean',
    label: 'Ocean',
    emoji: '🌊',
    file: require('../../assets/sounds/ocean.mp3'),
    isPremium: false,
    category: 'nature',
  },

  // ── PREMIUM ───────────────────────────────────────────────────────────────
  {
    id: 'thunder',
    label: 'Thunderstorm',
    emoji: '⛈️',
    file: require('../../assets/sounds/thunder.mp3'),
    isPremium: true,
    category: 'nature',
  },
  {
    id: 'library',
    label: 'Library',
    emoji: '📚',
    file: require('../../assets/sounds/library.mp3'),
    isPremium: true,
    category: 'indoor',
  },
  {
    id: 'wind',
    label: 'Wind',
    emoji: '💨',
    file: require('../../assets/sounds/wind.mp3'),
    isPremium: true,
    category: 'nature',
  },
  {
    id: 'river',
    label: 'River',
    emoji: '🏞️',
    file: require('../../assets/sounds/river.mp3'),
    isPremium: true,
    category: 'nature',
  },
  {
    id: 'crickets',
    label: 'Night Crickets',
    emoji: '🦗',
    file: require('../../assets/sounds/crickets.mp3'),
    isPremium: true,
    category: 'nature',
  },
  {
    id: 'fan',
    label: 'Electric Fan',
    emoji: '🌀',
    file: require('../../assets/sounds/fan.mp3'),
    isPremium: true,
    category: 'indoor',
  },
  {
    id: 'pinknoise',
    label: 'Pink Noise',
    emoji: '🎵',
    file: require('../../assets/sounds/pinknoise.mp3'),
    isPremium: true,
    category: 'noise',
  },
  {
    id: 'brownnoise',
    label: 'Brown Noise',
    emoji: '🟤',
    file: require('../../assets/sounds/brownnoise.mp3'),
    isPremium: true,
    category: 'noise',
  },
  {
    id: 'train',
    label: 'Train',
    emoji: '🚂',
    file: require('../../assets/sounds/train.mp3'),
    isPremium: true,
    category: 'urban',
  },
  {
    id: 'city',
    label: 'City',
    emoji: '🏙️',
    file: require('../../assets/sounds/city.mp3'),
    isPremium: true,
    category: 'urban',
  },
];

export const FREE_SOUNDS = SOUNDS.filter((s) => !s.isPremium);
export const PREMIUM_SOUNDS = SOUNDS.filter((s) => s.isPremium);

export const getSoundById = (id: string): SoundDef | undefined =>
  SOUNDS.find((s) => s.id === id);
