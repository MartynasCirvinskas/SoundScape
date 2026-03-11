import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Modal,
} from 'react-native';
import { COLORS, useThemeColors } from '../theme/colors';

const PRESETS_MIN = [5, 10, 15, 20, 30, 45, 60, 90];

interface Props {
  visible: boolean;
  isActive: boolean;
  remaining: string;
  onStart: (minutes: number) => void;
  onCancel: () => void;
  onClose: () => void;
}

export function SleepTimerSheet({ visible, isActive, remaining, onStart, onCancel, onClose }: Props) {
  const theme = useThemeColors();
  const [selected, setSelected] = useState(30);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableOpacity style={styles.backdrop} activeOpacity={1} onPress={onClose} />
      <View style={[styles.sheet, { backgroundColor: theme.surface }]}>
        <View style={styles.handle} />
        <Text style={[styles.title, { color: theme.onBackground }]}>😴 Sleep Timer</Text>

        {isActive ? (
          <View style={styles.activeContainer}>
            <Text style={[styles.remaining, { color: COLORS.primary }]}>{remaining}</Text>
            <Text style={[styles.subtext, { color: theme.onSurfaceVariant }]}>
              Sounds will fade out gently
            </Text>
            <TouchableOpacity
              style={[styles.cancelBtn, { borderColor: COLORS.primary }]}
              onPress={() => { onCancel(); onClose(); }}
            >
              <Text style={[styles.cancelText, { color: COLORS.primary }]}>Cancel Timer</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <Text style={[styles.subtext, { color: theme.onSurfaceVariant }]}>
              Sounds will fade out when the timer ends
            </Text>
            <View style={styles.grid}>
              {PRESETS_MIN.map((m) => (
                <TouchableOpacity
                  key={m}
                  style={[
                    styles.presetBtn,
                    { borderColor: selected === m ? COLORS.primary : theme.border },
                    selected === m && { backgroundColor: COLORS.primary + '22' },
                  ]}
                  onPress={() => setSelected(m)}
                >
                  <Text style={[
                    styles.presetText,
                    { color: selected === m ? COLORS.primary : theme.onSurface },
                  ]}>
                    {m >= 60 ? `${m / 60}h` : `${m}m`}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity
              style={styles.startBtn}
              onPress={() => { onStart(selected); onClose(); }}
            >
              <Text style={styles.startText}>Start Timer</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 48,
    gap: 16,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#555',
    alignSelf: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
  },
  subtext: {
    fontSize: 13,
    textAlign: 'center',
    marginTop: -8,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'center',
  },
  presetBtn: {
    borderWidth: 1.5,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 18,
  },
  presetText: {
    fontSize: 15,
    fontWeight: '600',
  },
  startBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 4,
  },
  startText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  activeContainer: {
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  remaining: {
    fontSize: 48,
    fontWeight: '700',
    letterSpacing: 2,
  },
  cancelBtn: {
    borderWidth: 1.5,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 32,
    marginTop: 8,
  },
  cancelText: {
    fontSize: 15,
    fontWeight: '600',
  },
});
