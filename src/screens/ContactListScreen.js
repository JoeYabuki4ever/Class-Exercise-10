import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ContactRow from '../components/ContactRow';
import RequestState from '../components/RequestState';
import { getUsers } from '../api/usersApi';
import { filterContacts } from '../utils/filterContacts';

export default function ContactListScreen({ navigation }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    async function loadUsers() {
      setLoading(true);
      setError(null);
      try {
        const data = await getUsers(controller.signal);
        if (active) setUsers(data);
      } catch (err) {
        if (active) setError(err.message || 'Unable to load contacts.');
      } finally {
        if (active) setLoading(false);
      }
    }
    loadUsers();
    return () => { active = false; controller.abort(); };
  }, [attempt]);

  if (loading || error) return <RequestState loading={loading} error={error} message="Loading contacts..." onRetry={() => setAttempt(a => a + 1)} />;
  const contacts = filterContacts(users, query);
  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>COMP3074  ·  WEB SERVICE LAB</Text>
        <Text style={styles.title}>Contact directory</Text>
        <Text style={styles.subtitle}>Live contacts from JSONPlaceholder</Text>
        <TextInput accessibilityLabel="Search contacts by name" value={query} onChangeText={setQuery}
          placeholder="Search by name" placeholderTextColor="#647785" autoCorrect={false} style={styles.search} />
        <Text style={styles.count}>{contacts.length} of {users.length} contacts</Text>
      </View>
      <FlatList data={contacts} keyExtractor={item => item.id.toString()} keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
        renderItem={({ item }) => <ContactRow user={item} onPress={() => navigation.navigate('Details', { userId: item.id })} />}
        ListEmptyComponent={<Text style={styles.empty}>No matching contacts.</Text>} />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1 }, header: { padding: 18, gap: 8 }, eyebrow: { color: '#175D80', fontSize: 11, fontWeight: '700', letterSpacing: 1 },
  title: { fontSize: 26, fontWeight: '700', color: '#152D40' }, subtitle: { fontSize: 14, color: '#526879' },
  search: { marginTop: 6, backgroundColor: '#FFFFFF', borderColor: '#C9D8E1', borderWidth: 1, borderRadius: 10, padding: 13, fontSize: 16, color: '#152D40' },
  count: { color: '#526879', fontSize: 13 }, list: { paddingHorizontal: 16, paddingBottom: 16 }, empty: { padding: 24, textAlign: 'center', color: '#526879' },
});
