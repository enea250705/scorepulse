import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { QueryProvider } from '../src/providers/QueryProvider';
import { ThemeProvider } from '../src/providers/ThemeProvider';
import { I18nProvider } from '../src/providers/I18nProvider';
import { NotificationsProvider } from '../src/providers/NotificationsProvider';
import '../src/data/adapters'; // Initialize mock adapter

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryProvider>
          <ThemeProvider>
            <I18nProvider>
              <NotificationsProvider>
                <StatusBar style="light" backgroundColor="#0c0c0c" />
                <Stack screenOptions={{ headerShown: false }}>
                  <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                  <Stack.Screen 
                    name="match/[matchId]" 
                    options={{ 
                      headerShown: false,
                      presentation: 'card',
                      gestureEnabled: true,
                    }} 
                  />
                  <Stack.Screen 
                    name="modals/search" 
                    options={{ 
                      presentation: 'modal',
                      headerShown: false,
                    }} 
                  />
                  <Stack.Screen 
                    name="modals/settings" 
                    options={{ 
                      presentation: 'modal',
                      headerShown: false,
                    }} 
                  />
                </Stack>
              </NotificationsProvider>
            </I18nProvider>
          </ThemeProvider>
        </QueryProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}