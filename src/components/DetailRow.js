import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function DetailRow({ label, value, onPress, hint }) {
  const display = value == null || value === '' ? 'Not available' : String(value);
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      {onPress && display !== 'Not available' ? (
        <Pressable accessibilityRole="link" accessibilityLabel={`${label}: ${display}`} accessibilityHint={hint}
          onPress={onPress} style={({ pressed }) => [styles.action, pressed && { opacity: 0.6 }]}>
          <Text style={styles.link}>{display}</Text>
          {hint && <Text style={styles.hint}>{hint}</Text>}
        </Pressable>
      ) : <Text selectable style={styles.value}>{display}</Text>}
    </View>
  );
}
const styles = StyleSheet.create({
  row: { paddingVertical: 10, borderBottomColor: '#E8EDF1', borderBottomWidth: StyleSheet.hairlineWidth },
  label: { color: '#526879', fontSize: 13, fontWeight: '700' },
  value: { color: '#152D40', fontSize: 16, marginTop: 4 }, action: { paddingVertical: 4 },
  link: { color: '#175D80', fontSize: 16, textDecorationLine: 'underline' },
  hint: { color: '#526879', marginTop: 4, fontSize: 12 },
});
