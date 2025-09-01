import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';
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

export default function HomeScreen() {
  const navigation = useNavigation<TabNavigationProp>();
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.banner}>
        <View style={styles.bannerIconWrap}>
          <Ionicons name="fast-food" size={36} color="#FF6B35" />
        </View>
        <View style={styles.bannerTextWrap}>
          <Text style={styles.bannerTitle}>Crave. Tap. Enjoy.</Text>
          <Text style={styles.bannerSubtitle}>Order from top restaurants near you.</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Popular Categories</Text>
      <View style={styles.row}>
        {['Burgers', 'Pizza', 'Coffee', 'Desserts'].map((item) => (
          <View key={item} style={styles.cardSmall}>
            <Text style={styles.cardSmallText}>{item}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Featured</Text>
      {[1, 2, 3].map((i) => (
        <View key={i} style={styles.cardLarge}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Delicious Bites #{i}</Text>
            <Text style={styles.cardTag}>30-40 min</Text>
          </View>
          <Text style={styles.cardSubtitle}>Free delivery for orders over $20</Text>
          <TouchableOpacity style={styles.cardButton} onPress={() => navigation.navigate('Menus')}>
            <Text style={styles.cardButtonText}>View Menu</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 16 },
  banner: {
    backgroundColor: '#FFEDE6',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  bannerImage: { width: 64, height: 64, marginRight: 12 },
  bannerIconWrap: { width: 64, height: 64, marginRight: 12, borderRadius: 16, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  bannerTextWrap: { flex: 1 },
  bannerTitle: { fontSize: 20, fontWeight: '800', color: '#111' },
  bannerSubtitle: { fontSize: 13, color: '#555', marginTop: 4 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginVertical: 8, color: '#111' },
  row: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  cardSmall: {
    flex: 1,
    backgroundColor: '#F7F7F7',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
  },
  cardSmallText: { fontWeight: '700', color: '#333' },
  cardLarge: {
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EEE',
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  cardTitle: { fontSize: 16, fontWeight: '800', color: '#111' },
  cardTag: { fontSize: 12, color: '#666' },
  cardSubtitle: { fontSize: 13, color: '#555', marginBottom: 8 },
  cardButton: {
    backgroundColor: '#FF6B35',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    height: 44,
  },
  cardButtonText: { color: '#fff', fontWeight: '700' },
});


