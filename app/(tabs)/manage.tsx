import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';
import { FurnitureItem } from '../../constants/data';
import FurnitureCard from '../../components/FurnitureCard';

export default function Manage() {
  const [items, setItems] = useState<FurnitureItem[]>([]);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const loadData = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem('@furniture_data');
      if (jsonValue) {
        const data: FurnitureItem[] = JSON.parse(jsonValue);
        // Sort newest first
        setItems(data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const confirmDelete = (id: string) => {
    Alert.alert(
      'ยืนยันการลบ', // Confirm Delete
      'คุณต้องการลบรายการนี้ใช่หรือไม่?', // Are you sure?
      [
        { text: 'ยกเลิก', style: 'cancel' }, // Cancel
        { text: 'ลบ', style: 'destructive', onPress: () => handleDelete(id) }, // Delete
      ]
    );
  };

  const handleDelete = async (id: string) => {
    try {
      const newData = items.filter(item => item.id !== id);
      setItems(newData);
      await AsyncStorage.setItem('@furniture_data', JSON.stringify(newData));
    } catch (e) {
      Alert.alert('Error', 'ไม่สามารถลบข้อมูลได้');
    }
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>ประวัติรายการ</Text>
        <Text style={styles.subtitle}>จัดการและตรวจสอบข้อมูลย้อนหลัง</Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <FurnitureCard item={item} onDelete={confirmDelete} />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>ไม่มีข้อมูลรายการ</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  subtitle: {
    fontSize: 14,
    color: '#95a5a6',
    marginTop: 4,
  },
  listContent: {
    padding: 20,
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    color: '#bdc3c7',
    fontSize: 16,
  }
});