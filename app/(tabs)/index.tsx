import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, SectionList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';
import { FurnitureItem } from '../../constants/data';
import FurnitureCard from '../../components/FurnitureCard';

export default function Dashboard() {
  const [items, setItems] = useState<FurnitureItem[]>([]);
  const [totalCost, setTotalCost] = useState(0);

  // Load data when screen focuses
  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const loadData = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem('@furniture_data');
      const data: FurnitureItem[] = jsonValue != null ? JSON.parse(jsonValue) : [];

      // Sort by date (newest first)
      const sorted = data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      setItems(sorted);

      const total = sorted.reduce((sum, item) => sum + item.price, 0);
      setTotalCost(total);
    } catch (e) {
      console.error('Failed to load data', e);
    }
  };

  // Group items by Date
  const sections = items.reduce((acc: any[], item) => {
    const dateObj = new Date(item.date);
    const dateKey = dateObj.toLocaleDateString('th-TH', {
      year: 'numeric', month: 'long', day: 'numeric'
    });

    const existingSection = acc.find(section => section.title === dateKey);
    if (existingSection) {
      existingSection.data.push(item);
    } else {
      acc.push({ title: dateKey, data: [item] });
    }
    return acc;
  }, []);

  const renderHeader = () => (
    <View>
      {/* Header Title */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>ภาพรวมค่าใช้จ่าย</Text>
        <Text style={styles.headerSubtitle}>Furniture Tracker</Text>
      </View>

      {/* Summary Card */}
      <View style={styles.summaryCard}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>มูลค่ารวม</Text>
          <Text style={styles.summaryValue}>
            {new Intl.NumberFormat('th-TH').format(totalCost)} ฿
          </Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>จำนวนชิ้น</Text>
          <Text style={styles.summaryValue}>{items.length}</Text>
        </View>
      </View>

      {/* Removed Quick Actions Section */}

      <Text style={styles.sectionTitle}>รายการล่าสุด</Text>
    </View>
  );

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.container}>
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <FurnitureCard item={item} />}
        renderSectionHeader={({ section: { title } }) => (
          <Text style={styles.dateHeader}>{title}</Text>
        )}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  listContent: {
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#95a5a6',
  },
  summaryCard: {
    flexDirection: 'row',
    backgroundColor: '#2c3e50',
    borderRadius: 16,
    padding: 20,
    marginBottom: 25,
    shadowColor: '#2c3e50',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  divider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginHorizontal: 10,
  },
  summaryLabel: {
    color: '#bdc3c7',
    fontSize: 14,
    marginBottom: 5,
  },
  summaryValue: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#34495e',
    marginBottom: 15,
  },
  dateHeader: {
    fontSize: 14,
    fontWeight: '600',
    color: '#7f8c8d',
    marginTop: 10,
    marginBottom: 10,
    backgroundColor: '#f8f9fa',
  },
});