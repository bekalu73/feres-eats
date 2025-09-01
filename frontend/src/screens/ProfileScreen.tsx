import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { CompositeNavigationProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../App';

type TabNavigationProp = BottomTabNavigationProp<{
  Home: undefined;
  Menus: undefined;
  Orders: undefined;
  Cart: undefined;
  Profile: undefined;
}>;

type ProfileNavigationProp = CompositeNavigationProp<
  TabNavigationProp,
  StackNavigationProp<RootStackParamList>
>;

export default function ProfileScreen() {
  const navigation = useNavigation<ProfileNavigationProp>();

  const profileOptions = [
    { title: 'Change Location', icon: 'location-outline', onPress: () => navigation.navigate('LocationPicker') },
    { title: 'Order History', icon: 'time-outline', onPress: () => navigation.navigate('Orders') },
    { title: 'Payment Methods', icon: 'card-outline', onPress: () => {} },
    { title: 'Notifications', icon: 'notifications-outline', onPress: () => {} },
    { title: 'Help & Support', icon: 'help-circle-outline', onPress: () => {} },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={40} color="#fff" />
        </View>
        <Text style={styles.name}>John Doe</Text>
        <Text style={styles.email}>john.doe@example.com</Text>
      </View>

      <View style={styles.optionsContainer}>
        {profileOptions.map((option, index) => (
          <TouchableOpacity key={index} style={styles.optionItem} onPress={option.onPress}>
            <Ionicons name={option.icon as any} size={24} color="#666" />
            <Text style={styles.optionText}>{option.title}</Text>
            <Ionicons name="chevron-forward" size={20} color="#ccc" />
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 16 },
  header: { alignItems: 'center', marginBottom: 32 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#FF6B35', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  name: { fontSize: 22, fontWeight: '800', color: '#111', marginBottom: 4 },
  email: { fontSize: 14, color: '#666' },
  optionsContainer: { gap: 12 },
  optionItem: { flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: '#f9f9f9', borderRadius: 12, gap: 12 },
  optionText: { flex: 1, fontSize: 16, color: '#333', fontWeight: '600' },
});


