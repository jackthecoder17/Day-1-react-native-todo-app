import { useThemeStore } from "@/store/themeStore";
import { Stack } from "expo-router";
import React from "react";
import { Text, TouchableOpacity } from "react-native";

export default function RootLayout() {
  const { theme, toggleTheme } = useThemeStore();
  const isDark = theme === 'dark';
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerRight: () => (
          <TouchableOpacity onPress={toggleTheme}>
            <Text style={{ color: isDark ? '#FBBF24' : '#111827' }}>{isDark ? 'Light' : 'Dark'}</Text>
          </TouchableOpacity>
        ),
        contentStyle: { backgroundColor: isDark ? '#0B0B0F' : '#FFFFFF' },
        headerStyle: { backgroundColor: isDark ? '#111827' : '#FFFFFF' },
        headerTintColor: isDark ? '#F9FAFB' : '#111827',
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false, title: '' }} />
      <Stack.Screen name="add" options={{ headerShown: false }} />
      <Stack.Screen name="todo/[id]" options={{ headerShown: true, title: 'Todo' }} />
      <Stack.Screen name="todo/edit/[id]" options={{ headerShown: true, title: 'Edit Todo' }} />
    </Stack>
  );
}
