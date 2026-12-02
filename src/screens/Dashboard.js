import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { C, shadow } from '../theme';

const tiles = [
  { t: 'Staff Records', d: 'Add & update employees', i: 'people', c: C.greenMid, to: 'Employees' },
  { t: 'Monthly Returns', d: 'Generate & submit', i: 'document-text', c: C.orange, to: 'Returns' },
  { t: 'Shortages', d: 'Schools below establishment', i: 'warning', c: C.red, to: 'Shortages' },
];
export default function Dashboard({ navigation }) {
  const logout = async () => { await AsyncStorage.multiRemove(['token', 'user']); navigation.reset({ index: 0, routes: [{ name: 'Welcome' }] }); };
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <View style={s.head}>
        <View><Text style={s.hi}>Ministry of Education</Text><Text style={s.name}>HR Dashboard</Text></View>
        <TouchableOpacity onPress={logout}><Ionicons name="log-out-outline" size={26} color="#fff" /></TouchableOpacity>
      </View>
      <ScrollView contentContainerStyle={{ padding: 18 }}>
        {tiles.map((x) => (
          <TouchableOpacity key={x.t} style={[s.tile, shadow]} onPress={() => navigation.navigate(x.to)} activeOpacity={0.85}>
            <View style={[s.icon, { backgroundColor: x.c }]}><Ionicons name={x.i} size={26} color="#fff" /></View>
            <View style={{ flex: 1 }}><Text style={s.tt}>{x.t}</Text><Text style={s.td}>{x.d}</Text></View>
            <Ionicons name="chevron-forward" size={22} color={C.grey} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}
const s = StyleSheet.create({
  head: { backgroundColor: C.green, padding: 22, paddingTop: 60, paddingBottom: 28, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  hi: { color: '#CFE8D5', fontSize: 13 }, name: { color: '#fff', fontSize: 26, fontWeight: '800' },
  tile: { backgroundColor: C.card, borderRadius: 18, padding: 16, flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  icon: { width: 52, height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  tt: { fontSize: 17, fontWeight: '700', color: C.ink }, td: { color: C.grey, marginTop: 2 },
});
