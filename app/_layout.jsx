
import React from 'react';
import { Stack } from 'expo-router';
import { useColorScheme } from 'react-native';
import { Colors } from '../constants/color';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme] ?? Colors.light;

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.navBackground,
        },
        headerTintColor: theme.title,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="index"
        options={{ title: 'Home' }}
      />

      <Stack.Screen
        name="about"
        options={{ title: 'About' }}
      />

      <Stack.Screen
        name="contact"
        options={{
          title: 'Contact',
          headerShown: false,
        }}
      />
    </Stack>
  );
}
