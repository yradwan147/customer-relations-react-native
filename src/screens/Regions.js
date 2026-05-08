import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Button from '../components/Button';
import Card from '../components/Card';
import { useCustomers, useRegions } from '../features/customers/hooks';

export default function RegionsScreen({ navigation }) {
  const { loaded, error } = useCustomers();
  const regions = useRegions();

  if (!loaded) {
    return (
      <SafeAreaView style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Pick a region</Text>
      {error ? <Text style={styles.error}>Error: {error}</Text> : null}

      <FlatList
        data={regions}
        keyExtractor={(r) => r}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No regions yet. Add a customer to get started.
          </Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => navigation.navigate('CustomersByRegion', { region: item })} activeOpacity={0.85}>
            <Card>
              <Text style={styles.regionName}>{item}</Text>
              <Text style={styles.hint}>tap to view customers →</Text>
            </Card>
          </TouchableOpacity>
        )}
      />

      <View style={styles.footer}>
        <Button title="Add new customer" icon="+" onPress={() => navigation.navigate('NewCustomer')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container : { flex: 1, backgroundColor: '#f7f9fc' },
  center    : { justifyContent: 'center', alignItems: 'center' },
  heading   : { fontSize: 22, fontWeight: '800', color: '#2c3e50', padding: 18, paddingBottom: 4 },
  regionName: { fontSize: 18, fontWeight: '700', color: '#2c3e50' },
  hint      : { fontSize: 12, color: '#7f8c8d', marginTop: 4 },
  footer    : { padding: 16, borderTopWidth: 1, borderTopColor: '#ecf0f1', backgroundColor: '#fff' },
  empty     : { textAlign: 'center', padding: 30, color: '#7f8c8d' },
  error     : { color: '#c0392b', textAlign: 'center', padding: 6 },
});
