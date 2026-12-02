import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { C } from '../theme';

export default function Welcome({ navigation }) {
  return (
    <LinearGradient colors={[C.green, '#0B3D1E', '#071F10']} style={s.fill}>
      <SafeAreaView style={s.fill}>
        <View style={s.stripe}>{[C.greenMid, C.red, '#000', C.orange].map((c) => <View key={c} style={{ flex: 1, backgroundColor: c }} />)}</View>
        <View style={s.center}>
          {/* Place the official Zambian Coat of Arms PNG (transparent background) at mobile/assets/coat_of_arms.png */}
          <Image source={require('../../assets/coat_of_arms.png')} style={s.crest} resizeMode="contain" />
          <Text style={s.republic}>REPUBLIC OF ZAMBIA</Text>
          <Text style={s.ministry}>MINISTRY OF EDUCATION</Text>
          <View style={s.divider} />
          <Text style={s.title}>Staff Returns{'\n'}Management System</Text>
          <Text style={s.sub}>Accurate staff data. Smarter staffing decisions. Reports on time.</Text>
        </View>
        <View style={s.bottom}>
          <TouchableOpacity style={s.btn} onPress={() => navigation.navigate('Login')} activeOpacity={0.85}>
            <Text style={s.btnText}>Get Started</Text>
          </TouchableOpacity>
          <Text style={s.foot}>Northern Province • Provincial Education Office</Text>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}
const s = StyleSheet.create({
  fill: { flex: 1 },
  stripe: { flexDirection: 'row', height: 6 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28 },
  crest: { width: 150, height: 150, marginBottom: 18 },
  republic: { color: '#F5C26B', letterSpacing: 3, fontSize: 12, fontWeight: '700' },
  ministry: { color: '#fff', fontSize: 20, fontWeight: '800', marginTop: 4, letterSpacing: 1 },
  divider: { width: 60, height: 3, backgroundColor: C.orange, borderRadius: 2, marginVertical: 18 },
  title: { color: '#fff', fontSize: 30, fontWeight: '800', textAlign: 'center', lineHeight: 38 },
  sub: { color: '#CFE8D5', textAlign: 'center', marginTop: 12, fontSize: 14, lineHeight: 20 },
  bottom: { padding: 24, alignItems: 'center' },
  btn: { backgroundColor: C.orange, width: '100%', paddingVertical: 16, borderRadius: 14, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '800', fontSize: 16, letterSpacing: 0.5 },
  foot: { color: '#9CC5A6', marginTop: 14, fontSize: 12 },
});
