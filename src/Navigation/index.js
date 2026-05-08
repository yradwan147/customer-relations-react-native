import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import WelcomeScreen           from '../screens/Welcome';
import RegionsScreen           from '../screens/Regions';
import CustomersByRegionScreen from '../screens/CustomersByRegion';
import CustomerDetailScreen    from '../screens/CustomerDetail';
import NewCustomerScreen       from '../screens/NewCustomer';
import EditCustomerScreen      from '../screens/EditCustomer';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Welcome"
        screenOptions={{
          headerStyle: { backgroundColor: '#fff' },
          headerTitleStyle: { fontWeight: '700', color: '#2c3e50' },
          contentStyle: { backgroundColor: '#f7f9fc' },
        }}
      >
        <Stack.Screen name="Welcome"            component={WelcomeScreen}           options={{ title: 'Customer Relations' }} />
        <Stack.Screen name="Regions"            component={RegionsScreen}           options={{ title: 'Regions' }} />
        <Stack.Screen name="CustomersByRegion"  component={CustomersByRegionScreen} options={({ route }) => ({ title: route.params.region })} />
        <Stack.Screen name="CustomerDetail"     component={CustomerDetailScreen}    options={{ title: 'Customer' }} />
        <Stack.Screen name="NewCustomer"        component={NewCustomerScreen}       options={{ title: 'New customer', presentation: 'modal' }} />
        <Stack.Screen name="EditCustomer"       component={EditCustomerScreen}      options={{ title: 'Edit customer' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
