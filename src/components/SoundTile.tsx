import React, { memo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, useColorScheme } from 'react-native';
import Slider from '@react-native-community/slider';
import Animated, {
  useAnimatedStyle,
  withTiming,
  useSharedValue,
  withRepeat,
  withSequence,
} from 'react-native-reanimated';
import { useEffect } from 'react';
import { SoundDef } from '../types/sound';
import { COLORS, useThemeColors } from '../theme/colors';

interface Props {
  sound: SoundDef;
  isActive: boolean;
  volume: number;
  isPremiumUser: boolean;
  onToggle: () => void;
  onVolumeChange: (v: number) => void;
  onPremiumPress?: () => void;
}

export const SoundTile = memo(function SoundTile({
  sound,
  isActive,
  volume,
  isPremiumUser,
  onToggle,
  onVolumeChange,
  onPremiumPress,
}: Props) {
  const theme = useThemeColors();
  const scheme = useColorScheme();
  const locked = sound.isPremium && !isPremiumUser;

  const scale = useSharedValue(1);
  const glow = useSharedValue(0);

  useEffect(() => {
    if (isActive) {
      glow.value = withRepeat(
        withSequence(
          withTiming(1, { duration: 1800 }),
          withTiming(0.4, { duration: 1800 })
        ),
        -1,
        true
      );
    } else {
      glow.value = withTiming(0, { duration: 300 });
    }
  }, [isActive]);

  const tileStyle = useAnimatedStyle(() => ({
    borderColor: isActive
      ? `rgba(124, 107, 245, ${glow.value})`
      : theme.border,
    backgroundColor: isActive ? theme.cardActive : theme.card,
    transform: [{ scale: scale.value }],
  }));

  const categoryColor = COLORS[sound.category];

  return (
    <TouchableOpacity
      onPressIn={() => { scale.value = withTiming(0.96, { duration: 80 }); }}
      onPressOut={() => { scale.value = withTiming(1, { duration: 100 }); }}
      onPress={locked ? onPremiumPress : onToggle}
      activeOpacity={1}
    >
      <Animated.View style={[styles.tile, tileStyle]}>
        {/* Category dot */}
        <View style={[styles.categoryDot, { backgroundColor: categoryColor }]} />

        {/* Emoji + label */}
        <Text style={styles.emoji}>{sound.emoji}</Text>
        <Text style={[styles.label, { color: theme.onSurface }]} numberOfLines={1}>
          {sound.label}
        </Text>

        {/* Premium lock */}
        {locked && (
          <View style={styles.lockBadge}>
            <Text style={styles.lockText}>PRO</Text>
          </View>
        )}

        {/* Active indicator */}
        {isActive && (
          <View style={styles.activeBar}>
            <View style={[styles.activeBarFill, { width: `${volume * 100}%` }]} />
          </View>
        )}

        {/* Volume slider (only when active) */}
        {isActive && (
          <Slider
            style={styles.slider}
            minimumValue={0.01}
            maximumValue={1}
            value={volume}
            onValueChange={onVolumeChange}
            minimumTrackTintColor={COLORS.primary}
            maximumTrackTintColor={theme.border}
            thumbTintColor={COLORS.primary}
          />
        )}
      </Animated.View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  tile: {
    borderRadius: 16,
    borderWidth: 1.5,
    padding: 12,
    alignItems: 'center',
    minHeight: 100,
    position: 'relative',
  },
  categoryDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  emoji: {
    fontSize: 30,
    marginBottom: 4,
    marginTop: 4,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  lockBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: COLORS.gold,
    borderRadius: 4,
    paddingHorizontal: 4,
    paddingVertical: 1,
  },
  lockText: {
    fontSize: 8,
    fontWeight: '800',
    color: '#000',
    letterSpacing: 0.5,
  },
  activeBar: {
    width: '100%',
    height: 3,
    backgroundColor: '#2A2A4A',
    borderRadius: 2,
    marginTop: 6,
    overflow: 'hidden',
  },
  activeBarFill: {
    height: 3,
    backgroundColor: COLORS.primary,
    borderRadius: 2,
  },
  slider: {
    width: '110%',
    height: 28,
    marginTop: 2,
  },
});
