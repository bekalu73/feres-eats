import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';

type TabNavigationProp = BottomTabNavigationProp<{
  Home: undefined;
  Menus: undefined;
  Orders: undefined;
  Cart: undefined;
  Profile: undefined;
}>;

export default function OrdersScreen() {
  const navigation = useNavigation<TabNavigationProp>();

  return (
    <View style={styles.container}>
      <Ionicons name="receipt-outline" size={64} color="#ccc" style={styles.icon} />
      <Text style={styles.title}>No Orders Yet</Text>
      <Text style={styles.subtitle}>Start exploring delicious meals and your orders will appear here!</Text>
      
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Menus')}>
        <Text style={styles.buttonText}>Browse Menus</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', padding: 16 },
  icon: { marginBottom: 16 },
  title: { fontSize: 22, fontWeight: '800', color: '#111', marginBottom: 8 },
  subtitle: { fontSize: 14, color: '#666', textAlign: 'center', marginBottom: 24, lineHeight: 20 },
  button: { height: 48, paddingHorizontal: 24, backgroundColor: '#FF6B35', borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});


