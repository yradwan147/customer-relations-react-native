import React, { useRef } from 'react';
import { TouchableOpacity, View, Text, Animated, StyleSheet } from 'react-native';

// Shared Button — used by every screen. Demonstrates Animated press feedback,
// flexbox layout, and an accessible disabled state.
export default function Button({ title, onPress, disabled = false, variant = 'primary', icon }) {
  const scale = useRef(new Animated.Value(1)).current;
  const animateTo = (to) =>
    Animated.spring(scale, { toValue: to, useNativeDriver: true, friction: 6 }).start();

  const palette = variant === 'danger'
    ? { bg: '#c0392b', fg: '#fff' }
    : variant === 'ghost'
      ? { bg: 'transparent', fg: '#2c3e50' }
      : { bg: '#2c3e50', fg: '#fff' };

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <TouchableOpacity
        accessibilityRole="button"
        accessibilityState={{ disabled }}
        disabled={disabled}
        onPressIn={() => animateTo(0.97)}
        onPressOut={() => animateTo(1)}
        onPress={onPress}
        activeOpacity={0.85}
      >
        <View style={[styles.button, { backgroundColor: palette.bg, opacity: disabled ? 0.5 : 1 }]}>
          {icon ? <Text style={[styles.icon, { color: palette.fg }]}>{icon} </Text> : null}
          <Text style={[styles.text, { color: palette.fg }]}>{title}</Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 10,
    minHeight: 44,
  },
  icon: { fontSize: 16 },
  text: { fontSize: 16, fontWeight: '600', letterSpacing: 0.3 },
});
