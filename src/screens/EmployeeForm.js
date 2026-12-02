import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Switch, ActivityIndicator } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { api } from '../api';
import { C } from '../theme';

const empty = { name: '', gender: 'Male', date_of_birth: '', marital_status: 'Single', nrc_no: '', ts_no: '', aes_no: '', employee_no: '',
  station_id: null, first_position_id: null, substantive_position_id: null, current_position_id: null, salary_scale_id: null,
  date_first_appointment: '', date_present_appointment: '', officer_confirmed: false, expected_confirmation_date: '', allowances_entitled: '',
  employment_status: 'Permanent', contract_details: '', retirement_date: '', end_of_contract: '', payroll_station_id: null,
  nationality: 'Zambian', cell_number: '', remarks: '' };

const Field = ({ label, children }) => (<View style={{ marginBottom: 12 }}><Text style={s.label}>{label}</Text>{children}</View>);
const Section = ({ t }) => <Text style={s.section}>{t}</Text>;

export default function EmployeeForm({ route, navigation }) {
  const id = route.params?.id;
  const [f, setF] = useState(empty); const [lk, setLk] = useState({ stations: [], positions: [], salary_scales: [] });
  const [qual, setQual] = useState({ qualification: '', year_obtained: '', specialisation: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const set = (k) => (v) => setF((p) => ({ ...p, [k]: v }));
  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const lookups = await api('/lookups');
        if (!active) return;
        setLk(lookups);
        if (id) {
          const employee = await api(`/employees/${id}`);
          if (active) setF({ ...empty, ...employee });
        }
      } catch (e) {
        if (active) Alert.alert('Could not load', e.message);
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => { active = false; };
  }, [id]);

  const text = (k, ph, extra = {}) => <TextInput style={s.input} value={f[k] ?? ''} onChangeText={set(k)} placeholder={ph} {...extra} />;
  const pick = (k, items, lab, val = 'id') => (
    <View style={s.pick}><Picker selectedValue={f[k]} onValueChange={set(k)}>
      <Picker.Item label="— Select —" value={null} />{items.map((i) => <Picker.Item key={i.id} label={i[lab]} value={i[val]} />)}
    </Picker></View>);
  const opts = (k, arr) => <View style={s.pick}><Picker selectedValue={f[k]} onValueChange={set(k)}>{arr.map((a) => <Picker.Item key={a} label={a} value={a} />)}</Picker></View>;

  const save = async () => {
    if (saving) return;
    const required = [
      ['station_id', 'Station'],
      ['name', 'Full name'],
      ['gender', 'Gender'],
      ['date_of_birth', 'Date of birth'],
      ['nrc_no', 'NRC number'],
      ['employee_no', 'Employee number'],
      ['employment_status', 'Employment status'],
    ];
    const missing = required.find(([key]) => key === 'station_id' ? !f[key] : !String(f[key] ?? '').trim());
    if (missing) {
      Alert.alert('Required field', `${missing[1]} is required.`);
      return;
    }
    if (qual.year_obtained && (!/^\d{4}$/.test(qual.year_obtained) || Number(qual.year_obtained) < 1900)) {
      Alert.alert('Invalid year', 'Enter a four-digit year obtained.');
      return;
    }

    const body = { ...f };
    ['name', 'nrc_no', 'ts_no', 'aes_no', 'employee_no', 'date_of_birth', 'date_first_appointment',
      'date_present_appointment', 'expected_confirmation_date', 'allowances_entitled', 'contract_details',
      'retirement_date', 'end_of_contract', 'nationality', 'cell_number', 'remarks'].forEach((key) => {
        if (typeof body[key] === 'string') body[key] = body[key].trim() || null;
      });
    Object.keys(body).forEach((k) => body[k] === '' && (body[k] = null));
    if (!id && qual.qualification.trim()) {
      body.qualifications = [{
        qualification: qual.qualification.trim(),
        year_obtained: qual.year_obtained ? Number(qual.year_obtained) : null,
        specialisation: qual.specialisation.trim() || null,
      }];
    }
    setSaving(true);
    try {
      await api(id ? `/employees/${id}` : '/employees', { method: id ? 'PUT' : 'POST', body });
      navigation.goBack();
    } catch (e) {
      Alert.alert('Could not save', e.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <View style={[s.loading, { backgroundColor: C.bg }]}>
        <ActivityIndicator size="large" color={C.greenMid} />
      </View>
    );
  }

  return (
    <ScrollView style={{ backgroundColor: C.bg }} contentContainerStyle={{ padding: 18, paddingBottom: 60 }}>
      <Section t="Personal" />
      <Field label="Full name">{text('name', 'Full name')}</Field>
      <Field label="Gender">{opts('gender', ['Male', 'Female'])}</Field>
      <Field label="Date of birth (YYYY-MM-DD)">{text('date_of_birth', '1990-01-31')}</Field>
      <Field label="Marital status">{opts('marital_status', ['Single', 'Married', 'Divorced', 'Widowed'])}</Field>
      <Field label="NRC No.">{text('nrc_no', '000000/00/1')}</Field>
      <Field label="Nationality">{text('nationality', 'Zambian')}</Field>
      <Field label="Cell number">{text('cell_number', '09XXXXXXXX', { keyboardType: 'phone-pad' })}</Field>

      <Section t="Employment" />
      <Field label="Station">{pick('station_id', lk.stations, 'name')}</Field>
      <Field label="Employee No.">{text('employee_no', 'Employee number')}</Field>
      <Field label="TS No.">{text('ts_no', 'TS number')}</Field>
      <Field label="AE/S No.">{text('aes_no', 'AE/S number')}</Field>
      <Field label="Position (first appointment)">{pick('first_position_id', lk.positions, 'title')}</Field>
      <Field label="Substantive position">{pick('substantive_position_id', lk.positions, 'title')}</Field>
      <Field label="Current position">{pick('current_position_id', lk.positions, 'title')}</Field>
      <Field label="Salary scale">{pick('salary_scale_id', lk.salary_scales, 'scale')}</Field>
      <Field label="Date of first appointment">{text('date_first_appointment', 'YYYY-MM-DD')}</Field>
      <Field label="Date of present appointment">{text('date_present_appointment', 'YYYY-MM-DD')}</Field>
      <Field label="Officer confirmed?"><Switch value={!!f.officer_confirmed} onValueChange={set('officer_confirmed')} trackColor={{ true: C.greenMid }} /></Field>
      <Field label="Expected date of confirmation / sub-promotion">{text('expected_confirmation_date', 'YYYY-MM-DD')}</Field>
      <Field label="Allowances entitled">{text('allowances_entitled', 'e.g. Rural hardship')}</Field>
      <Field label="Status of employment">{opts('employment_status', ['Permanent', 'Contract'])}</Field>
      {f.employment_status === 'Contract' && (<><Field label="Contract details">{text('contract_details', 'Details')}</Field><Field label="End of contract">{text('end_of_contract', 'YYYY-MM-DD')}</Field></>)}
      <Field label="Retirement date">{text('retirement_date', 'YYYY-MM-DD')}</Field>
      <Field label="Payroll point (station)">{pick('payroll_station_id', lk.stations, 'name')}</Field>

      {!id && (<><Section t="Qualification" />
        <Field label="Qualification">
          <TextInput style={s.input} value={qual.qualification} onChangeText={(v) => setQual({ ...qual, qualification: v })} placeholder="e.g. Diploma in Education" /></Field>
        <Field label="Year obtained"><TextInput style={s.input} value={qual.year_obtained} onChangeText={(v) => setQual({ ...qual, year_obtained: v })} keyboardType="number-pad" placeholder="2015" /></Field>
        <Field label="Specialisation / Major"><TextInput style={s.input} value={qual.specialisation} onChangeText={(v) => setQual({ ...qual, specialisation: v })} placeholder="e.g. Mathematics" /></Field></>)}

      <Field label="Remarks">{text('remarks', 'Remarks', { multiline: true })}</Field>
      <TouchableOpacity style={[s.btn, saving && s.btnDisabled]} onPress={save} disabled={saving}>
        {saving ? <ActivityIndicator color="#fff" /> : <Text style={s.btnText}>Save Employee</Text>}
      </TouchableOpacity>
    </ScrollView>
  );
}
const s = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  section: { color: C.green, fontWeight: '800', fontSize: 15, marginTop: 10, marginBottom: 10, borderBottomWidth: 2, borderBottomColor: C.orange, alignSelf: 'flex-start', paddingBottom: 3 },
  label: { color: C.grey, fontSize: 12, fontWeight: '700', marginBottom: 5 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: C.line, borderRadius: 12, padding: 12 },
  pick: { backgroundColor: '#fff', borderWidth: 1, borderColor: C.line, borderRadius: 12, overflow: 'hidden' },
  btn: { backgroundColor: C.greenMid, padding: 16, borderRadius: 14, alignItems: 'center', marginTop: 14 }, btnText: { color: '#fff', fontWeight: '800', fontSize: 16 },
  btnDisabled: { opacity: 0.65 },
});
