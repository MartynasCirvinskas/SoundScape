import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  Alert, useColorScheme, StatusBar,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/AppNavigator';
import { Preset } from '../types/sound';
import { loadPresets, deletePreset, isPremiumUser } from '../store/presetsStore';
import { useAudioMixer } from '../hooks/useAudioMixer';
import { COLORS, useThemeColors } from '../theme/colors';
import { getSoundById } from '../data/sounds';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Presets'>;
};

export function PresetsScreen({ navigation }: Props) {
  const theme = useThemeColors();
  const scheme = useColorScheme();
  const [presets, setPresets] = useState<Preset[]>([]);
  const [premium, setPremium] = useState(false);
  const { loadPreset } = useAudioMixer();

  useFocusEffect(
    useCallback(() => {
      loadPresets().then(setPresets);
      isPremiumUser().then(setPremium);
    }, [])
  );

  const handleLoad = (preset: Preset) => {
    loadPreset(preset.sounds, premium);
    navigation.goBack();
  };

  const handleDelete = (id: string, name: string) => {
    Alert.alert('Delete Preset', `Delete "${name}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deletePreset(id);
          setPresets((prev) => prev.filter((p) => p.id !== id));
        },
      },
    ]);
  };

  const renderPreset = ({ item }: { item: Preset }) => {
    const emojis = item.sounds
      .map((s) => getSoundById(s.id)?.emoji ?? '🔊')
      .slice(0, 5)
      .join(' ');

    return (
      <TouchableOpacity
        style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}
        onPress={() => handleLoad(item)}
      >
        <View style={styles.cardContent}>
          <Text style={styles.cardEmojis}>{emojis}</Text>
          <View style={{ flex: 1 }}>
            <Text style={[styles.cardName, { color: theme.onSurface }]}>{item.name}</Text>
            <Text style={[styles.cardMeta, { color: theme.onSurfaceVariant }]}>
              {item.sounds.length} sound{item.sounds.length !== 1 ? 's' : ''}
            </Text>
          </View>
          <TouchableOpacity onPress={() => handleDelete(item.id, item.name)} style={styles.deleteBtn}>
            <Text style={{ color: theme.onSurfaceVariant, fontSize: 18 }}>🗑️</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={scheme === 'dark' ? 'light-content' : 'dark-content'} backgroundColor={theme.background} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={[styles.backIcon, { color: theme.onBackground }]}>←</Text>
        </TouchableOpacity>
        <Text style={[styles.title, { color: theme.onBackground }]}>Saved Mixes</Text>
        <View style={{ width: 40 }} />
      </View>

      {presets.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyEmoji}>📁</Text>
          <Text style={[styles.emptyText, { color: theme.onSurfaceVariant }]}>
            No presets yet.{'\n'}Go mix some sounds and save your favourite combo!
          </Text>
        </View>
      ) : (
        <FlatList
          data={presets}
          renderItem={renderPreset}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 60,
    paddingBottom: 16,
  },
  backBtn: { padding: 8 },
  backIcon: { fontSize: 24, fontWeight: '600' },
  title: { fontSize: 20, fontWeight: '700' },
  list: { padding: 16, gap: 12 },
  card: {
    borderRadius: 16,
    borderWidth: 1.5,
    padding: 16,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  cardEmojis: { fontSize: 22 },
  cardName: { fontSize: 16, fontWeight: '600' },
  cardMeta: { fontSize: 12, marginTop: 2 },
  deleteBtn: { padding: 4 },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    gap: 16,
  },
  emptyEmoji: { fontSize: 56 },
  emptyText: { fontSize: 15, textAlign: 'center', lineHeight: 22 },
});
