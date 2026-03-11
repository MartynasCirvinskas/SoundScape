# 🎵 SoundScape — Ambient Sound Mixer

> Mix rain, café, fireplace & more. Focus better. Sleep easier.

A clean, monetizable ambient sound mixer for Android & iOS — built with React Native + Expo.

## Features

- 🎛️ Mix 16 ambient sounds with individual volume sliders
- 💾 Save & load custom presets (your favourite combos)
- 😴 Sleep timer with gentle 30-second fade-out
- 🔒 Free tier (6 sounds) + Pro unlock (16 sounds, $2.99/mo)
- 🌙 Dark/light mode
- 📳 Haptic feedback
- 🎵 Background audio (timer keeps running when screen is off)

## Sound Library

**Free (6):** Rain 🌧️ · Café ☕ · White Noise 〰️ · Forest 🌲 · Fireplace 🔥 · Ocean 🌊

**Pro (10):** Thunderstorm ⛈️ · Library 📚 · Wind 💨 · River 🏞️ · Night Crickets 🦗 · Electric Fan 🌀 · Pink Noise 🎵 · Brown Noise 🟤 · Train 🚂 · City 🏙️

## Monetization

- **Free:** 6 sounds + sleep timer
- **Pro:** $2.99/month or $19.99/year — all 16 sounds + presets
- IAP: Integrate [RevenueCat](https://revenuecat.com) for production purchase flow
- Ads: Add AdMob banner for free tier (optional)

## Getting Started

```bash
git clone https://github.com/MartynasCirvinskas/SoundScape.git
cd SoundScape
npm install
```

### Add sound files

Put royalty-free `.mp3` or `.ogg` files in `assets/sounds/`:

```
assets/sounds/
  rain.mp3
  cafe.mp3
  whitenoise.mp3
  forest.mp3
  fireplace.mp3
  ocean.mp3
  thunder.mp3
  library.mp3
  wind.mp3
  river.mp3
  crickets.mp3
  fan.mp3
  pinknoise.mp3
  brownnoise.mp3
  train.mp3
  city.mp3
```

**Good sources (free):**
- [freesound.org](https://freesound.org) (CC0/CC-BY)
- [pixabay.com/sound-effects](https://pixabay.com/sound-effects/) (royalty-free)
- [mynoise.net](https://mynoise.net)

Then run:

```bash
npx expo start
```

Press `a` for Android, `i` for iOS, or scan QR with **Expo Go**.

## Tech Stack

| Layer | Tech |
|-------|------|
| Framework | React Native 0.74 + Expo SDK 51 |
| Audio | expo-av (multi-track, background) |
| Animations | React Native Reanimated 3 |
| Navigation | React Navigation v6 |
| Storage | AsyncStorage |
| Haptics | expo-haptics |
| Sliders | @react-native-community/slider |

## License

MIT
