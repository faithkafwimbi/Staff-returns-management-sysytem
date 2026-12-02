import { NativeModules } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Derives the dev machine's LAN IP from Metro's bundle URL (fallback: current PC IP)
const devHost = NativeModules.SourceCode?.scriptURL?.match(/^https?:\/\/([^/:]+)/)?.[1];
export const BASE_URL = `http://${devHost || '10.18.32.103'}:8000/api`;
export async function api(path, { method = 'GET', body } = {}) {
  const token = await AsyncStorage.getItem('token');
  const res = await fetch(BASE_URL + path, {
    method,
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || Object.values(data.errors || {}).flat()[0] || 'Request failed');
  return data;
}
