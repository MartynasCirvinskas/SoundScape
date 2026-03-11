import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useColorScheme } from 'react-native';
import { MixerScreen } from '../screens/MixerScreen';
import { PresetsScreen } from '../screens/PresetsScreen';

export type RootStackParamList = {
  Mixer: undefined;
  Presets: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const DarkAppTheme = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, background: '#0A0A12' },
};

export function AppNavigator() {
  const scheme = useColorScheme();
  return (
    <NavigationContainer theme={scheme === 'dark' ? DarkAppTheme : DefaultTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
        <Stack.Screen name="Mixer" component={MixerScreen} />
        <Stack.Screen name="Presets" component={PresetsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
