import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { api } from '../api';
import { C, shadow } from '../theme';

export default function Shortages() {
  const [rows, setRows] = useState([]);
  useEffect(() => { api('/reports/shortages').then(setRows).catch(() => {}); }, []);
  return (
    <FlatList style={{ backgroundColor: C.bg }} contentContainerStyle={{ padding: 14 }} data={rows} keyExtractor={(_, i) => String(i)}
      ListEmptyComponent={<Text style={{ textAlign: 'center', color: C.grey, marginTop: 40 }}>No shortages or surpluses found</Text>}
      renderItem={({ item }) => {
        const short = item.shortage > 0;
        return (<View style={[s.card, shadow, { borderLeftColor: short ? C.red : C.orange }]}>
          <View style={{ flex: 1 }}><Text style={s.t}>{item.station}</Text><Text style={s.m}>{item.position}</Text>
            <Text style={s.m}>Approved {item.approved_posts} • Actual {item.actual}</Text></View>
          <Text style={[s.n, { color: short ? C.red : C.orange }]}>{short ? `-${item.shortage}` : `+${-item.shortage}`}</Text>
        </View>);
      }} />
  );
}
const s = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 14, borderLeftWidth: 5, flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  t: { fontWeight: '700', fontSize: 16, color: C.ink }, m: { color: C.grey, marginTop: 2, fontSize: 13 }, n: { fontSize: 26, fontWeight: '800' },
});
