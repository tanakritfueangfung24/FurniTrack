import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, StyleSheet, TouchableOpacity,
  ScrollView, Image, Alert, Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FontAwesome6 } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { CATEGORIES, CategoryType, FurnitureItem } from '../../constants/data';

export default function AddItem() {
  const router = useRouter();
  const params = useLocalSearchParams();

  // Form State
  const [category, setCategory] = useState<CategoryType>('Living');
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  useEffect(() => {
    if (params.selectedCategory) {
      const catParam = params.selectedCategory as CategoryType;
      const isValid = CATEGORIES.some(c => c.id === catParam);
      if (isValid) {
        setCategory(catParam);
      }
    }
  }, [params.selectedCategory]);

  const handleSave = async () => {
    if (!name || !price) {
      Alert.alert('ข้อมูลไม่ครบ', 'กรุณากรอกชื่อและราคา');
      return;
    }

    const newItem: FurnitureItem = {
      id: Date.now().toString(),
      name,
      price: parseFloat(price),
      category,
      image,
      date: date.toISOString(),
    };

    try {
      const existingData = await AsyncStorage.getItem('@furniture_data');
      const data = existingData ? JSON.parse(existingData) : [];
      data.push(newItem);
      await AsyncStorage.setItem('@furniture_data', JSON.stringify(data));

      setName('');
      setPrice('');
      setImage('');
      setDate(new Date());
      setCategory('Living');

      Alert.alert('สำเร็จ', 'บันทึกข้อมูลเรียบร้อย', [
        { text: 'ตกลง', onPress: () => router.push('/(tabs)') }
      ]);
    } catch (e) {
      Alert.alert('Error', 'Failed to save data');
    }
  };

  const onDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setDate(selectedDate);
      if (Platform.OS === 'android') setShowDatePicker(false);
    }
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>เพิ่มรายการใหม่</Text>

        <Text style={styles.label}>หมวดหมู่</Text>
        <View style={styles.categoryGrid}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={[
                styles.catButton,
                category === cat.id && { backgroundColor: cat.color, borderColor: cat.color }
              ]}
              onPress={() => setCategory(cat.id)}
            >
              <FontAwesome6
                name={cat.icon}
                size={18}
                color={category === cat.id ? '#fff' : '#7f8c8d'}
              />
              <Text style={[
                styles.catText,
                category === cat.id && { color: '#fff', fontWeight: 'bold' }
              ]}>
                {cat.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>ชื่อรายการ</Text>
        <TextInput
          style={styles.input}
          placeholder="เช่น โซฟา, โต๊ะทำงาน"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>ราคา (บาท)</Text>
        <TextInput
          style={styles.input}
          placeholder="0"
          keyboardType="numeric"
          value={price}
          onChangeText={setPrice}
        />

        <Text style={styles.label}>ลิงก์รูปภาพ (URL)</Text>
        <TextInput
          style={styles.input}
          placeholder="https://example.com/image.jpg"
          value={image}
          onChangeText={setImage}
          autoCapitalize="none"
        />

        <View style={styles.previewContainer}>
          {image ? (
            <Image
              source={{ uri: image }}
              style={styles.previewImage}
              resizeMode="contain"
            />
          ) : (
            <View style={styles.placeholderBox}>
              <FontAwesome6 name="image" size={30} color="#bdc3c7" />
              <Text style={styles.placeholderText}>ตัวอย่างรูปภาพ</Text>
            </View>
          )}
        </View>

        <Text style={styles.label}>วันที่บันทึก</Text>
        <TouchableOpacity
          style={styles.dateBtn}
          onPress={() => setShowDatePicker(true)}
        >
          <FontAwesome6 name="calendar-days" size={18} color="#2c3e50" />
          <Text style={styles.dateText}>
            {date.toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric' })}
          </Text>
        </TouchableOpacity>

        {showDatePicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={onDateChange}
            maximumDate={new Date()}
          />
        )}

        <TouchableOpacity style={styles.submitBtn} onPress={handleSave}>
          <Text style={styles.submitBtnText}>บันทึกรายการ</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#34495e',
    marginBottom: 8,
    marginTop: 10,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 10,
  },
  catButton: {
    width: '31%', // ปรับเป็น 31% หรือ 30% เพื่อให้วางได้ 3 อันพอดี (31 * 3 + gap = 100%)
    height: 70,
    borderWidth: 1,
    borderColor: '#ecf0f1',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    marginBottom: 10,
  },
  catText: {
    fontSize: 12,
    marginTop: 5,
    color: '#7f8c8d',
  },
  input: {
    borderWidth: 1,
    borderColor: '#dfe6e9',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fdfdfd',
    color: '#2c3e50',
  },
  previewContainer: {
    marginTop: 15,
    height: 150,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#f1f2f6',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee',
    borderStyle: 'dashed',
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  placeholderBox: {
    alignItems: 'center',
  },
  placeholderText: {
    color: '#bdc3c7',
    marginTop: 5,
    fontSize: 12,
  },
  dateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f2f6',
    padding: 12,
    borderRadius: 10,
  },
  dateText: {
    marginLeft: 10,
    fontSize: 16,
    color: '#2c3e50',
  },
  submitBtn: {
    backgroundColor: '#2c3e50',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 20,
    shadowColor: '#2c3e50',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  submitBtnText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});