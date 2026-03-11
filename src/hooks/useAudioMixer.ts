import { useState, useEffect, useRef, useCallback } from 'react';
import { Audio, AVPlaybackStatus } from 'expo-av';
import * as Haptics from 'expo-haptics';
import { SoundId, ActiveSound } from '../types/sound';
import { getSoundById } from '../data/sounds';

interface SoundInstance {
  id: SoundId;
  sound: Audio.Sound;
  volume: number;
}

export function useAudioMixer() {
  const [activeSounds, setActiveSounds] = useState<ActiveSound[]>([]);
  const instances = useRef<Map<SoundId, SoundInstance>>(new Map());
  const fadingOut = useRef<Map<SoundId, NodeJS.Timeout>>(new Map());

  // Configure audio session for background playback
  useEffect(() => {
    Audio.setAudioModeAsync({
      allowsRecordingIOS: false,
      staysActiveInBackground: true,
      playsInSilentModeIOS: true,
      shouldDuckAndroid: false,
      playThroughEarpieceAndroid: false,
    });
    return () => {
      stopAll();
    };
  }, []);

  const stopAll = useCallback(async () => {
    for (const inst of instances.current.values()) {
      try {
        await inst.sound.stopAsync();
        await inst.sound.unloadAsync();
      } catch {}
    }
    instances.current.clear();
    setActiveSounds([]);
  }, []);

  const toggleSound = useCallback(async (id: SoundId, isPremium: boolean, userIsPremium: boolean) => {
    if (isPremium && !userIsPremium) return; // gate premium

    const existing = instances.current.get(id);

    if (existing) {
      // Stop & remove
      const timer = fadingOut.current.get(id);
      if (timer) clearTimeout(timer);
      try {
        await existing.sound.stopAsync();
        await existing.sound.unloadAsync();
      } catch {}
      instances.current.delete(id);
      setActiveSounds((prev) => prev.filter((s) => s.id !== id));
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } else {
      // Load & play
      const def = getSoundById(id);
      if (!def) return;
      try {
        const { sound } = await Audio.Sound.createAsync(def.file, {
          isLooping: true,
          volume: 0.7,
          shouldPlay: true,
        });
        instances.current.set(id, { id, sound, volume: 0.7 });
        setActiveSounds((prev) => [...prev, { id, volume: 0.7 }]);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      } catch (e) {
        console.warn('Failed to load sound:', id, e);
      }
    }
  }, []);

  const setVolume = useCallback(async (id: SoundId, volume: number) => {
    const inst = instances.current.get(id);
    if (!inst) return;
    inst.volume = volume;
    try {
      await inst.sound.setVolumeAsync(volume);
    } catch {}
    setActiveSounds((prev) =>
      prev.map((s) => (s.id === id ? { ...s, volume } : s))
    );
  }, []);

  const loadPreset = useCallback(async (sounds: ActiveSound[], userIsPremium: boolean) => {
    // Stop all current
    await stopAll();
    // Start all preset sounds
    for (const { id, volume } of sounds) {
      const def = getSoundById(id);
      if (!def) continue;
      if (def.isPremium && !userIsPremium) continue;
      try {
        const { sound } = await Audio.Sound.createAsync(def.file, {
          isLooping: true,
          volume,
          shouldPlay: true,
        });
        instances.current.set(id, { id, sound, volume });
      } catch (e) {
        console.warn('Failed to load preset sound:', id, e);
      }
    }
    const loaded = sounds.filter((s) => instances.current.has(s.id));
    setActiveSounds(loaded);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }, [stopAll]);

  // Fade out all sounds over durationMs, then stop
  const fadeOutAll = useCallback(async (durationMs: number) => {
    const steps = 20;
    const stepMs = durationMs / steps;
    const insts = Array.from(instances.current.values());

    for (let i = 1; i <= steps; i++) {
      const factor = 1 - i / steps;
      setTimeout(async () => {
        for (const inst of insts) {
          try {
            await inst.sound.setVolumeAsync(inst.volume * factor);
          } catch {}
        }
        if (i === steps) {
          await stopAll();
        }
      }, i * stepMs);
    }
  }, [stopAll]);

  const isActive = useCallback((id: SoundId) => instances.current.has(id), []);

  const getVolume = useCallback(
    (id: SoundId) => activeSounds.find((s) => s.id === id)?.volume ?? 0.7,
    [activeSounds]
  );

  return {
    activeSounds,
    toggleSound,
    setVolume,
    loadPreset,
    stopAll,
    fadeOutAll,
    isActive,
    getVolume,
    isAnyPlaying: activeSounds.length > 0,
  };
}
