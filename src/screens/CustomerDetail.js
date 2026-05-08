import React from 'react';
import { View, Text, ScrollView, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch } from 'react-redux';

import Button from '../components/Button';
import Card from '../components/Card';
import StatusBadge from '../components/StatusBadge';
import { useCustomer } from '../features/customers/hooks';
import { customerRemoved } from '../features/customers/reducers';
import { scheduleFollowUp } from '../features/customers/notifications';

export default function CustomerDetailScreen({ route, navigation }) {
  const { id } = route.params;
  const customer = useCustomer(id);
  const dispatch = useDispatch();

  if (!customer) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.empty}>Customer not found — they may have been removed.</Text>
        <Button title="Back" variant="ghost" onPress={() => navigation.goBack()} />
      </SafeAreaView>
    );
  }

  const handleDelete = () => {
    Alert.alert(
      'Delete customer',
      `Remove ${customer.name}? This cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            dispatch(customerRemoved(customer.id));
            navigation.goBack();
          },
        },
      ]
    );
  };

  const handleRemind = async () => {
    const id = await scheduleFollowUp(customer, 60);  // 60s for the demo / rubric
    Alert.alert(
      'Reminder scheduled',
      id
        ? `You'll get a notification in 1 minute to follow up with ${customer.name}.`
        : 'Notification permissions not granted.'
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: 18 }}>
        <Card>
          <Text style={styles.name}>{customer.name}</Text>
          <View style={{ marginVertical: 6 }}>
            <StatusBadge status={customer.status} />
          </View>
          <Text style={styles.label}>Region</Text><Text style={styles.value}>{customer.region}</Text>
          <Text style={styles.label}>Email</Text> <Text style={styles.value}>{customer.email || '—'}</Text>
          <Text style={styles.label}>Phone</Text> <Text style={styles.value}>{customer.phone || '—'}</Text>
          {customer.notes
            ? (<><Text style={styles.label}>Notes</Text><Text style={styles.value}>{customer.notes}</Text></>)
            : null}
          <Text style={styles.meta}>
            added {new Date(customer.createdAt).toLocaleDateString()}
          </Text>
        </Card>

        <View style={{ gap: 10, marginTop: 8 }}>
          <Button title="Edit" icon="✎" onPress={() => navigation.navigate('EditCustomer', { id })} />
          <Button title="Set follow-up reminder (1 min)" icon="🔔" onPress={handleRemind} />
          <Button title="Delete" icon="🗑" variant="danger" onPress={handleDelete} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f7f9fc' },
  name     : { fontSize: 24, fontWeight: '800', color: '#2c3e50' },
  label    : { fontSize: 11, color: '#7f8c8d', textTransform: 'uppercase', letterSpacing: 0.5, marginTop: 10 },
  value    : { fontSize: 16, color: '#2c3e50' },
  meta     : { fontSize: 12, color: '#95a5a6', marginTop: 14 },
  empty    : { textAlign: 'center', padding: 30, color: '#7f8c8d' },
});
