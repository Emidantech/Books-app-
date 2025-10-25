import { Stack } from 'expo-router';
import React from 'react';
import { Text } from 'react-native';

export default function Layout() {
  try {
    return <Stack screenOptions={{ headerShown: false }} />;
  } catch (error) {
    return <Text>Error: {String(error)}</Text>;
  }
}
