import Constants from 'expo-constants';
import { Platform } from 'react-native';

/**
 * Returns the configurable API base URL.
 * Precedence:
 * 1. process.env.EXPO_PUBLIC_API_URL
 * 2. Constants.expoConfig?.extra?.apiUrl
 * 3. Computer LAN IP for Expo Go on physical devices
 */
export function getApiBaseUrl(): string {
  if (process.env.EXPO_PUBLIC_API_URL && process.env.EXPO_PUBLIC_API_URL.trim().length > 0) {
    return process.env.EXPO_PUBLIC_API_URL.replace(/\/+$/, '');
  }

  const extraUrl = Constants.expoConfig?.extra?.apiUrl as string | undefined;
  if (extraUrl && extraUrl.trim().length > 0) {
    return extraUrl.replace(/\/+$/, '');
  }

  // Development LAN default so physical devices on Wi-Fi reach the dev machine
  return 'http://192.168.1.15:5174';
}

export const API_TIMEOUT_MS = 10000;
