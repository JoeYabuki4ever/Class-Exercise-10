import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function ContactRow({ user, onPress }) {
  const initials = String(user.name ?? '?').split(/\s+/).slice(0, 2).map(word => word.charAt(0)).join('').toUpperCase();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`Open ${user.name}`} onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      <View style={styles.avatar}><Text style={styles.initials}>{initials}</Text></View>
      <View style={styles.text}>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>
      </View>
      <Text style={styles.chevron}>›</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#FFFFFF', padding: 16, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#DCE5EB' },
  pressed: { opacity: 0.65 },
  avatar: { width: 46, height: 46, borderRadius: 23, backgroundColor: '#E0EFF4', alignItems: 'center', justifyContent: 'center' },
  initials: { fontSize: 16, fontWeight: '700', color: '#175D80' },
  text: { flex: 1 }, name: { fontSize: 17, fontWeight: '600', color: '#152D40' },
  email: { marginTop: 4, fontSize: 14, color: '#526879' }, chevron: { fontSize: 25, color: '#175D80' },
});
