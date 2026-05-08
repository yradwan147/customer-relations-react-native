import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView } from 'react-native';
import Button from '../../../components/Button';

const STATUSES = ['Lead', 'Customer', 'Inactive'];

// Shared form used by both NewCustomerScreen and EditCustomerScreen.
// `initial` is undefined for create, populated for edit.
export default function CustomerForm({ initial, onSubmit, onCancel, submitTitle }) {
  const [name, setName]         = useState(initial?.name   ?? '');
  const [region, setRegion]     = useState(initial?.region ?? '');
  const [status, setStatus]     = useState(initial?.status ?? 'Lead');
  const [email, setEmail]       = useState(initial?.email  ?? '');
  const [phone, setPhone]       = useState(initial?.phone  ?? '');
  const [notes, setNotes]       = useState(initial?.notes  ?? '');

  const valid = name.trim().length > 0 && region.trim().length > 0;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Field label="Name *"   value={name}   onChangeText={setName}   placeholder="Acme Corp" />
      <Field label="Region *" value={region} onChangeText={setRegion} placeholder="North / South / East / West / …" />

      <Text style={styles.label}>Status</Text>
      <View style={styles.statusRow}>
        {STATUSES.map((s) => (
          <Button
            key={s}
            title={s}
            variant={status === s ? 'primary' : 'ghost'}
            onPress={() => setStatus(s)}
          />
        ))}
      </View>

      <Field label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      <Field label="Phone" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
      <Field label="Notes" value={notes} onChangeText={setNotes} multiline />

      <View style={styles.buttons}>
        <Button title="Cancel" variant="ghost" onPress={onCancel} />
        <Button
          title={submitTitle || 'Save'}
          disabled={!valid}
          onPress={() => onSubmit({ name, region, status, email, phone, notes })}
          icon="✓"
        />
      </View>
    </ScrollView>
  );
}

function Field({ label, multiline, ...props }) {
  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, multiline && { height: 90, textAlignVertical: 'top' }]}
        multiline={multiline}
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container : { padding: 18, gap: 12 },
  fieldGroup: { marginBottom: 8 },
  label     : { fontSize: 13, fontWeight: '700', color: '#34495e', marginBottom: 4, textTransform: 'uppercase', letterSpacing: 0.5 },
  input     : { backgroundColor: '#fff', borderColor: '#dcdde1', borderWidth: 1, borderRadius: 8, padding: 10, fontSize: 16 },
  statusRow : { flexDirection: 'row', gap: 8, flexWrap: 'wrap', marginBottom: 6 },
  buttons   : { flexDirection: 'row', justifyContent: 'space-between', marginTop: 18, gap: 10 },
});
