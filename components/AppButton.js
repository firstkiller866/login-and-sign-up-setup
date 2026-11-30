import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';

export default function AppButton({ title, onPress, variant = 'primary', icon }) {
  const isPrimary = variant === 'primary';

  return (
    <TouchableOpacity
      style={[styles.button, isPrimary ? styles.primary : styles.outline]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.row}>
        {icon ? <Text style={styles.icon}>{icon}</Text> : null}
        <Text style={[styles.text, isPrimary ? styles.textPrimary : styles.textOutline]}>
          {title}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  primary: { backgroundColor: '#2F66F2' },
  outline: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5E7EB' },
  row: { flexDirection: 'row', alignItems: 'center' },
  icon: { fontSize: 16, fontWeight: 'bold', marginRight: 8 },
  text: { fontSize: 14, fontWeight: '600' },
  textPrimary: { color: '#FFFFFF' },
  textOutline: { color: '#111827' },
});