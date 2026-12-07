import React, { useEffect, useState } from 'react';
import { Alert, Linking, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DetailRow from '../components/DetailRow';
import RequestState from '../components/RequestState';
import { getUser } from '../api/usersApi';
import { phoneUrl, emailUrl, websiteUrl, mapUrl } from '../utils/contactLinks';

function Section({ title, children }) {
  return <View style={styles.section}><Text style={styles.sectionTitle}>{title}</Text>{children}</View>;
}

export default function ContactDetailsScreen({ route }) {
  const { userId } = route.params;
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    async function loadUser() {
      setLoading(true);
      setError(null);
      try {
        const data = await getUser(userId, controller.signal);
        if (active) setUser(data);
      } catch (err) {
        if (active) setError(err.message || 'Unable to load contact.');
      } finally {
        if (active) setLoading(false);
      }
    }
    loadUser();
    return () => { active = false; controller.abort(); };
  }, [userId, attempt]);

  async function openLink(makeUrl, label) {
    try {
      await Linking.openURL(makeUrl());
    } catch (err) {
      Alert.alert('Unable to open', `${label} could not be opened on this device.`);
    }
  }
  if (loading || error || !user) return <RequestState loading={loading} error={error || 'No contact received.'} message="Loading contact..." onRetry={() => setAttempt(a => a + 1)} />;
  const address = user.address ?? {};
  const geo = address.geo ?? {};
  const company = user.company ?? {};
  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <Text style={styles.eyebrow}>CONTACT RECORD</Text>
          <Text style={styles.title}>{user.name}</Text>
          <Text style={styles.subtitle}>@{user.username}</Text>
        </View>
        <Section title="Contact information">
          <DetailRow label="ID" value={user.id} />
          <DetailRow label="Username" value={user.username} />
          <DetailRow label="Email" value={user.email} hint="Open email app" onPress={() => openLink(() => emailUrl(user.email), 'Email app')} />
          <DetailRow label="Phone" value={user.phone} hint="Tap to open Android dialer" onPress={() => openLink(() => phoneUrl(user.phone), 'Phone dialer')} />
          <DetailRow label="Website" value={user.website} hint="Open website" onPress={() => openLink(() => websiteUrl(user.website), 'Website')} />
        </Section>
        <Section title="Address">
          <DetailRow label="Street" value={address.street} />
          <DetailRow label="Suite" value={address.suite} />
          <DetailRow label="City" value={address.city} />
          <DetailRow label="Zip code" value={address.zipcode} />
          <DetailRow label="Latitude" value={geo.lat} />
          <DetailRow label="Longitude" value={geo.lng} />
          <DetailRow label="Map" value={geo.lat != null && geo.lng != null ? 'Open coordinates in map' : null} onPress={() => openLink(() => mapUrl(geo.lat, geo.lng), 'Map app')} />
        </Section>
        <Section title="Company">
          <DetailRow label="Name" value={company.name} />
          <DetailRow label="Catch phrase" value={company.catchPhrase} />
          <DetailRow label="Business" value={company.bs} />
        </Section>
      </ScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1 }, content: { padding: 16, paddingBottom: 28, gap: 16 },
  hero: { padding: 20, borderRadius: 14, backgroundColor: '#175D80', gap: 6 },
  eyebrow: { color: '#CFE8F4', fontSize: 11, fontWeight: '700', letterSpacing: 1 },
  title: { fontSize: 26, fontWeight: '700', color: '#FFFFFF' }, subtitle: { color: '#E0EFF4', fontSize: 15 },
  section: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16 },
  sectionTitle: { fontSize: 19, fontWeight: '700', color: '#152D40', marginBottom: 5 },
});
