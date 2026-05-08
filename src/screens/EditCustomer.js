import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet, Text } from 'react-native';
import { useDispatch } from 'react-redux';

import CustomerForm from '../features/customers/components/CustomerForm';
import { useCustomer } from '../features/customers/hooks';
import { customerUpdated } from '../features/customers/reducers';

export default function EditCustomerScreen({ route, navigation }) {
  const { id } = route.params;
  const customer = useCustomer(id);
  const dispatch = useDispatch();

  if (!customer) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.empty}>Customer not found.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <CustomerForm
        initial={customer}
        submitTitle="Save changes"
        onSubmit={(updates) => {
          dispatch(customerUpdated({ id: customer.id, ...updates }));
          navigation.goBack();
        }}
        onCancel={() => navigation.goBack()}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f7f9fc' },
  empty    : { textAlign: 'center', padding: 30, color: '#7f8c8d' },
});
