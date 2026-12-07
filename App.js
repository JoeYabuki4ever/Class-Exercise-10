import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ContactListScreen from './src/screens/ContactListScreen';
import ContactDetailsScreen from './src/screens/ContactDetailsScreen';

const Stack = createNativeStackNavigator();
const theme = { ...DefaultTheme, colors: { ...DefaultTheme.colors,
  primary: '#175D80', background: '#F2F6F9', card: '#FFFFFF', text: '#152D40', border: '#DCE5EB' } };

export default function App() {
  return (
    <NavigationContainer theme={theme}>
      <StatusBar barStyle="dark-content" />
      <Stack.Navigator initialRouteName="Contacts" screenOptions={{
        headerTintColor: '#175D80', headerTitleStyle: { fontWeight: '700' },
        headerShadowVisible: false,
      }}>
        <Stack.Screen name="Contacts" component={ContactListScreen} options={{ title: 'Contacts' }} />
        <Stack.Screen name="Details" component={ContactDetailsScreen} options={{ title: 'Contact Details' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
