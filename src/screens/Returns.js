import React, { useCallback, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { api } from '../api';
import { C, shadow } from '../theme';

const M = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
export default function Returns() {
  const [rows, setRows] = useState([]);
  const load = useCallback(() => { api('/returns').then(setRows).catch(() => {}); }, []);
  useFocusEffect(load);
  const now = new Date();
  const generate = async () => {
    try { await api('/returns/generate', { method: 'POST', body: { month: now.getMonth() + 1, year: now.getFullYear() } }); load(); }
    catch (e) { Alert.alert('Error', e.message); }
  };
  const submit = (r) => Alert.alert('Submit return', `Submit ${M[r.month - 1]} ${r.year}? This cannot be edited afterwards.`, [
    { text: 'Cancel' }, { text: 'Submit', onPress: async () => { await api(`/returns/${r.id}/submit`, { method: 'POST' }); load(); } }]);
  return (
    <View style={{ flex: 1, backgroundColor: C.bg, padding: 14 }}>
      <TouchableOpacity style={s.gen} onPress={generate}><Text style={s.genT}>+ Generate {M[now.getMonth()]} {now.getFullYear()} Return</Text></TouchableOpacity>
      <FlatList data={rows} keyExtractor={(r) => String(r.id)} renderItem={({ item }) => (
        <View style={[s.card, shadow]}>
          <View style={{ flex: 1 }}><Text style={s.t}>{M[item.month - 1]} {item.year}</Text>
            <Text style={[s.badge, { color: item.status === 'Draft' ? C.orange : C.greenMid }]}>{item.status}</Text></View>
          {item.status === 'Draft' && <TouchableOpacity style={s.sub} onPress={() => submit(item)}><Text style={{ color: '#fff', fontWeight: '700' }}>Submit</Text></TouchableOpacity>}
        </View>)} />
    </View>
  );
}
const s = StyleSheet.create({
  gen: { backgroundColor: C.green, padding: 15, borderRadius: 14, alignItems: 'center', marginBottom: 14 }, genT: { color: '#fff', fontWeight: '800' },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 16, flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  t: { fontSize: 17, fontWeight: '700', color: C.ink }, badge: { fontWeight: '700', marginTop: 3 },
  sub: { backgroundColor: C.orange, paddingHorizontal: 18, paddingVertical: 10, borderRadius: 10 },
});
