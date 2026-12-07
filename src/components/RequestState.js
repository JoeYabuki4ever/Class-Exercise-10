import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

export default function RequestState({ loading, error, message, onRetry }) {
  return (
    <View style={styles.center}>
      {loading ? <><ActivityIndicator size="large" color="#175D80" /><Text style={styles.message}>{message}</Text></> : (
        <><Text style={styles.title}>Unable to load data</Text><Text style={styles.error}>{error}</Text>
          <Text style={styles.message}>Check your internet connection and try again.</Text>
          <Pressable accessibilityRole="button" onPress={onRetry} style={styles.button}><Text style={styles.buttonText}>Retry</Text></Pressable></>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 },
  title: { fontWeight: '700', fontSize: 20, color: '#152D40' }, message: { color: '#526879', textAlign: 'center' },
  error: { color: '#A82736', textAlign: 'center' }, button: { backgroundColor: '#175D80', borderRadius: 10, paddingVertical: 12, paddingHorizontal: 28 },
  buttonText: { color: '#FFFFFF', fontWeight: '700' },
});
