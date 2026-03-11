import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Alert, useColorScheme, StatusBar, TextInput, FlatList,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { SOUNDS } from '../data/sounds';
import { SoundId } from '../types/sound';
import { useAudioMixer } from '../hooks/useAudioMixer';
import { useSleepTimer } from '../hooks/useSleepTimer';
import { SoundTile } from '../components/SoundTile';
import { SleepTimerSheet } from '../components/SleepTimerSheet';
import { COLORS, useThemeColors } from '../theme/colors';
import { isPremiumUser, savePreset, loadPresets } from '../store/presetsStore';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Mixer'>;
};

const NUM_COLS = 3;

export function MixerScreen({ navigation }: Props) {
  const theme = useThemeColors();
  const scheme = useColorScheme();
  const [isPremium, setIsPremium] = useState(false);
  const [timerVisible, setTimerVisible] = useState(false);
  const [presetName, setPresetName] = useState('');
  const [namingVisible, setNamingVisible] = useState(false);

  const { activeSounds, toggleSound, setVolume, loadPreset, fadeOutAll, isActive, getVolume, isAnyPlaying, stopAll } = useAudioMixer();

  const { timer, start: startTimer, cancel: cancelTimer, formatRemaining } = useSleepTimer(
    (fadeDurationMs) => fadeOutAll(fadeDurationMs)
  );

  useEffect(() => {
    isPremiumUser().then(setIsPremium);
  }, []);

  const handleToggle = useCallback((id: SoundId, isPremiumSound: boolean) => {
    toggleSound(id, isPremiumSound, isPremium);
  }, [toggleSound, isPremium]);

  const handleSavePreset = async () => {
    if (activeSounds.length === 0) {
      Alert.alert('Nothing playing', 'Start some sounds first, then save as preset.');
      return;
    }
    setNamingVisible(true);
  };

  const confirmSavePreset = async () => {
    const name = presetName.trim() || `Mix ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    await savePreset(name, activeSounds);
    setNamingVisible(false);
    setPresetName('');
    Alert.alert('✅ Saved!', `Preset "${name}" saved.`);
  };

  const handlePremiumPress = () => {
    Alert.alert(
      '✨ SoundScape Pro',
      'Unlock 10 premium sounds, custom presets, and remove ads for just $2.99/month.\n\nStart 7-day free trial.',
      [
        { text: 'Maybe Later', style: 'cancel' },
        { text: 'Try Free', onPress: () => {
          // TODO: trigger RevenueCat purchase flow
          Alert.alert('Coming soon', 'IAP integration coming in next build.');
        }},
      ]
    );
  };

  const renderItem = ({ item }: { item: typeof SOUNDS[0] }) => (
    <View style={{ flex: 1, padding: 5 }}>
      <SoundTile
        sound={item}
        isActive={isActive(item.id)}
        volume={getVolume(item.id)}
        isPremiumUser={isPremium}
        onToggle={() => handleToggle(item.id, item.isPremium)}
        onVolumeChange={(v) => setVolume(item.id, v)}
        onPremiumPress={handlePremiumPress}
      />
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar
        barStyle={scheme === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor={theme.background}
      />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.title, { color: theme.onBackground }]}>🎵 SoundScape</Text>
          <Text style={[styles.subtitle, { color: theme.onSurfaceVariant }]}>
            {isAnyPlaying ? `${activeSounds.length} sound${activeSounds.length > 1 ? 's' : ''} playing` : 'Tap sounds to mix'}
          </Text>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={[styles.iconBtn, timer.enabled && { backgroundColor: COLORS.primary + '33' }]}
            onPress={() => setTimerVisible(true)}
          >
            <Text style={styles.iconBtnText}>😴</Text>
            {timer.enabled && (
              <Text style={styles.timerBadge}>{formatRemaining()}</Text>
            )}
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.navigate('Presets')}>
            <Text style={styles.iconBtnText}>📁</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Sound grid */}
      <FlatList
        data={SOUNDS}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={NUM_COLS}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
      />

      {/* Bottom bar */}
      <View style={[styles.bottomBar, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        {isAnyPlaying ? (
          <>
            <TouchableOpacity style={styles.bottomBtn} onPress={stopAll}>
              <Text style={[styles.bottomBtnText, { color: theme.onSurfaceVariant }]}>⏹ Stop All</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.bottomBtnPrimary]} onPress={handleSavePreset}>
              <Text style={styles.bottomBtnPrimaryText}>💾 Save Mix</Text>
            </TouchableOpacity>
          </>
        ) : (
          <Text style={[styles.hint, { color: theme.onSurfaceVariant }]}>
            Tap any sound to start mixing ✨
          </Text>
        )}
      </View>

      {/* Sleep timer sheet */}
      <SleepTimerSheet
        visible={timerVisible}
        isActive={timer.enabled}
        remaining={formatRemaining()}
        onStart={startTimer}
        onCancel={cancelTimer}
        onClose={() => setTimerVisible(false)}
      />

      {/* Preset naming modal */}
      {namingVisible && (
        <View style={styles.namingOverlay}>
          <View style={[styles.namingSheet, { backgroundColor: theme.surface }]}>
            <Text style={[styles.namingTitle, { color: theme.onBackground }]}>Name your mix</Text>
            <TextInput
              style={[styles.namingInput, { color: theme.onSurface, borderColor: theme.border }]}
              placeholder="e.g. Deep Focus, Rainy Night..."
              placeholderTextColor={theme.onSurfaceVariant}
              value={presetName}
              onChangeText={setPresetName}
              autoFocus
            />
            <View style={styles.namingActions}>
              <TouchableOpacity onPress={() => { setNamingVisible(false); setPresetName(''); }}>
                <Text style={{ color: theme.onSurfaceVariant, fontSize: 15 }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={confirmSavePreset}>
                <Text style={styles.saveBtnText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 12,
  },
  title: { fontSize: 22, fontWeight: '800' },
  subtitle: { fontSize: 13, marginTop: 2 },
  headerActions: { flexDirection: 'row', gap: 8 },
  iconBtn: {
    padding: 8,
    borderRadius: 12,
    alignItems: 'center',
    minWidth: 44,
  },
  iconBtnText: { fontSize: 22 },
  timerBadge: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: '700',
    marginTop: 2,
  },
  grid: {
    paddingHorizontal: 10,
    paddingBottom: 80,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    paddingBottom: 28,
    gap: 12,
  },
  bottomBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  bottomBtnText: { fontSize: 15, fontWeight: '600' },
  bottomBtnPrimary: {
    flex: 1,
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  bottomBtnPrimaryText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  hint: { fontSize: 14 },
  namingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    padding: 24,
  },
  namingSheet: {
    borderRadius: 20,
    padding: 24,
    gap: 16,
  },
  namingTitle: { fontSize: 18, fontWeight: '700', textAlign: 'center' },
  namingInput: {
    borderWidth: 1.5,
    borderRadius: 12,
    padding: 12,
    fontSize: 15,
  },
  namingActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  saveBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 10,
  },
  saveBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
