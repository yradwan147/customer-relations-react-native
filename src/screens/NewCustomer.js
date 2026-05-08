import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';

import CustomerForm from '../features/customers/components/CustomerForm';
import { customerAdded } from '../features/customers/reducers';

export default function NewCustomerScreen({ route, navigation }) {
  const dispatch = useDispatch();
  const seedRegion = route?.params?.region;

  return (
    <SafeAreaView style={styles.container}>
      <CustomerForm
        initial={seedRegion ? { region: seedRegion } : undefined}
        submitTitle="Create"
        onSubmit={(payload) => {
          dispatch(customerAdded(payload));
          navigation.goBack();
        }}
        onCancel={() => navigation.goBack()}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f7f9fc' },
});
