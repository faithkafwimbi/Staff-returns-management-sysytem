import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api } from '../api';
import { C, shadow } from '../theme';

export default function Login({ navigation }) {
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [busy, setBusy] = useState(false);
  const submit = async () => {
    setBusy(true);
    try {
      const d = await api('/login', { method: 'POST', body: { email, password } });
      await AsyncStorage.setItem('token', d.token); await AsyncStorage.setItem('user', JSON.stringify(d.user));
      navigation.reset({ index: 0, routes: [{ name: 'Dashboard' }] });
    } catch (e) { Alert.alert('Login failed', e.message); } finally { setBusy(false); }
  };
  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={s.wrap}>
      <View style={s.head}><Text style={s.h1}>Welcome back</Text><Text style={s.h2}>Sign in to manage staff returns</Text></View>
      <View style={[s.card, shadow]}>
        <Text style={s.label}>Email</Text>
        <TextInput style={s.input} value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholder="name@moe.gov.zm" />
        <Text style={s.label}>Password</Text>
        <TextInput style={s.input} value={password} onChangeText={setPassword} secureTextEntry placeholder="••••••••" />
        <TouchableOpacity style={s.btn} onPress={submit} disabled={busy}>
          {busy ? <ActivityIndicator color="#fff" /> : <Text style={s.btnText}>Sign In</Text>}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
const s = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: C.bg, justifyContent: 'center' },
  head: { backgroundColor: C.green, padding: 28, paddingTop: 70, paddingBottom: 60, borderBottomLeftRadius: 32, borderBottomRightRadius: 32, position: 'absolute', top: 0, left: 0, right: 0 },
  h1: { color: '#fff', fontSize: 28, fontWeight: '800' }, h2: { color: '#CFE8D5', marginTop: 4 },
  card: { backgroundColor: C.card, margin: 22, marginTop: 120, padding: 22, borderRadius: 20 },
  label: { color: C.grey, fontSize: 12, fontWeight: '700', marginBottom: 6, marginTop: 10 },
  input: { borderWidth: 1, borderColor: C.line, borderRadius: 12, padding: 13, fontSize: 15, backgroundColor: '#FAFAFA' },
  btn: { backgroundColor: C.greenMid, padding: 15, borderRadius: 12, alignItems: 'center', marginTop: 22 },
  btnText: { color: '#fff', fontWeight: '800', fontSize: 16 },
});
