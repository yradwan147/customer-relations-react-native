import React, { useState, useMemo } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, TextInput, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch } from 'react-redux';

import Card from '../components/Card';
import Button from '../components/Button';
import StatusBadge from '../components/StatusBadge';
import { useRegionCustomers } from '../features/customers/hooks';
import { loadRequested } from '../features/customers/reducers';

export default function CustomersByRegionScreen({ route, navigation }) {
  const { region } = route.params;
  const customers  = useRegionCustomers(region);
  const [filter, setFilter] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const dispatch = useDispatch();

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return customers;
    return customers.filter((c) =>
      [c.name, c.email, c.notes, c.status].some((v) => (v || '').toLowerCase().includes(q))
    );
  }, [customers, filter]);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>{region}</Text>
      <Text style={styles.subheading}>{customers.length} customer{customers.length === 1 ? '' : 's'}</Text>

      <TextInput
        style={styles.search}
        placeholder="Search by name, status, notes…"
        value={filter}
        onChangeText={setFilter}
      />

      <FlatList
        data={filtered}
        keyExtractor={(c) => c.id}
        contentContainerStyle={{ padding: 16 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              dispatch(loadRequested());
              setTimeout(() => setRefreshing(false), 600);
            }}
          />
        }
        ListEmptyComponent={<Text style={styles.empty}>No customers match.</Text>}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => navigation.navigate('CustomerDetail', { id: item.id })} activeOpacity={0.85}>
            <Card>
              <View style={styles.row}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{item.name}</Text>
                  {item.notes ? <Text style={styles.notes} numberOfLines={1}>{item.notes}</Text> : null}
                </View>
                <StatusBadge status={item.status} />
              </View>
            </Card>
          </TouchableOpacity>
        )}
      />

      <View style={styles.footer}>
        <Button
          title="Add new customer in this region"
          icon="+"
          onPress={() => navigation.navigate('NewCustomer', { region })}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container : { flex: 1, backgroundColor: '#f7f9fc' },
  heading   : { fontSize: 24, fontWeight: '800', color: '#2c3e50', paddingHorizontal: 18, paddingTop: 14 },
  subheading: { fontSize: 13, color: '#7f8c8d', paddingHorizontal: 18, paddingBottom: 6 },
  search    : { marginHorizontal: 16, marginTop: 8, padding: 10, backgroundColor: '#fff',
                borderRadius: 10, borderWidth: 1, borderColor: '#dcdde1' },
  row       : { flexDirection: 'row', alignItems: 'center', gap: 8 },
  name      : { fontSize: 16, fontWeight: '700', color: '#2c3e50' },
  notes     : { fontSize: 13, color: '#7f8c8d', marginTop: 2 },
  empty     : { textAlign: 'center', padding: 30, color: '#7f8c8d' },
  footer    : { padding: 16, borderTopWidth: 1, borderTopColor: '#ecf0f1', backgroundColor: '#fff' },
});
