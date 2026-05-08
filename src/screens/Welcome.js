import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { useDispatch } from 'react-redux';
import { SafeAreaView } from 'react-native-safe-area-context';

import Button from '../components/Button';
import { clearStorageRequested, loadRequested } from '../features/customers/reducers';

export default function WelcomeScreen({ navigation }) {
  const dispatch = useDispatch();
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fade, { toValue: 1, duration: 600, useNativeDriver: true }).start();
  }, [fade]);

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={[styles.center, { opacity: fade }]}>
        <Text style={styles.title}>Customer Relations</Text>
        <Text style={styles.subtitle}>
          Manage your sales region's customers — quickly capture meetings,
          contact info and follow-up reminders right from the field.
        </Text>
      </Animated.View>

      <View style={styles.actions}>
        <Button title="Continue"             icon="→" onPress={() => navigation.navigate('Regions')} />
        <Button title="Reload from storage"  variant="ghost" onPress={() => dispatch(loadRequested())} />
        <Button title="Clear local storage"  variant="ghost" onPress={() => dispatch(clearStorageRequested())} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#f7f9fc' },
  center   : { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title    : { fontSize: 32, fontWeight: '800', color: '#2c3e50', marginBottom: 12, textAlign: 'center' },
  subtitle : { fontSize: 16, color: '#5d6d7e', textAlign: 'center', lineHeight: 22, paddingHorizontal: 12 },
  actions  : { gap: 10, marginBottom: 8 },
});
