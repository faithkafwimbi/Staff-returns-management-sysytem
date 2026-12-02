import React, { useCallback, useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { api } from '../api';
import { C, shadow } from '../theme';

export default function Employees({ navigation }) {
  const [rows, setRows] = useState([]); const [q, setQ] = useState('');
  const load = useCallback(() => { api(`/employees?q=${encodeURIComponent(q)}`).then((d) => setRows(d.data)).catch(() => {}); }, [q]);
  useFocusEffect(load);
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <TextInput style={s.search} placeholder="Search name, NRC or employee no." value={q} onChangeText={setQ} onSubmitEditing={load} />
      <FlatList data={rows} keyExtractor={(i) => String(i.id)} contentContainerStyle={{ padding: 14, paddingBottom: 90 }}
        ListEmptyComponent={<Text style={{ textAlign: 'center', color: C.grey, marginTop: 40 }}>No employees yet</Text>}
        renderItem={({ item }) => (
          <TouchableOpacity style={[s.card, shadow]} onPress={() => navigation.navigate('EmployeeForm', { id: item.id })}>
            <View style={s.avatar}><Text style={s.av}>{item.name?.[0]}</Text></View>
            <View style={{ flex: 1 }}>
              <Text style={s.name}>{item.name}</Text>
              <Text style={s.meta}>{item.current_position?.title || 'No position'} • {item.station?.name}</Text>
              <Text style={s.meta}>Emp# {item.employee_no} • {item.employment_status}</Text>
            </View>
          </TouchableOpacity>
        )} />
      <TouchableOpacity style={s.fab} onPress={() => navigation.navigate('EmployeeForm')}><Ionicons name="add" size={30} color="#fff" /></TouchableOpacity>
    </View>
  );
}
const s = StyleSheet.create({
  search: { margin: 14, marginBottom: 0, backgroundColor: '#fff', borderRadius: 12, padding: 13, borderWidth: 1, borderColor: C.line },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 14, flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  avatar: { width: 46, height: 46, borderRadius: 23, backgroundColor: C.greenSoft, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  av: { color: C.green, fontWeight: '800', fontSize: 18 }, name: { fontWeight: '700', fontSize: 16, color: C.ink }, meta: { color: C.grey, fontSize: 12, marginTop: 2 },
  fab: { position: 'absolute', right: 20, bottom: 26, backgroundColor: C.orange, width: 60, height: 60, borderRadius: 30, alignItems: 'center', justifyContent: 'center', ...shadow },
});
