import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import { FurnitureItem, CATEGORIES } from '../constants/data';

interface Props {
  item: FurnitureItem;
  onDelete?: (id: string) => void;
}

export default function FurnitureCard({ item, onDelete }: Props) {
  // Find category definition for styling
  const categoryDef = CATEGORIES.find((c) => c.id === item.category);
  const color = categoryDef ? categoryDef.color : '#ccc';
  const iconName = categoryDef ? categoryDef.icon : 'question';
  const label = categoryDef ? categoryDef.label : 'ทั่วไป';

  // Format Price: 1,500 ฿
  const formattedPrice = new Intl.NumberFormat('th-TH', {
    style: 'decimal',
    minimumFractionDigits: 0,
  }).format(item.price) + ' ฿';

  // ลบส่วนการแปลงเวลาออก (Time formatting removed)

  return (
    <View style={styles.card}>
      {/* Left: Image or Icon Placeholder */}
      <View style={styles.imageContainer}>
        {item.image ? (
          <Image source={{ uri: item.image }} style={styles.image} resizeMode="cover" />
        ) : (
          <View style={[styles.iconPlaceholder, { backgroundColor: color }]}>
            <FontAwesome6 name={iconName} size={20} color="#fff" />
          </View>
        )}
      </View>

      {/* Center: Details */}
      <View style={styles.details}>
        <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
        <View style={styles.badgeContainer}>
          <View style={[styles.dot, { backgroundColor: color }]} />
          <Text style={styles.categoryLabel}>{label}</Text>
        </View>
      </View>

      {/* Right: Price & Delete */}
      <View style={styles.rightSection}>
        <Text style={styles.price}>{formattedPrice}</Text>
        {/* Time Removed */}
        {onDelete && (
          <TouchableOpacity onPress={() => onDelete(item.id)} style={styles.deleteBtn}>
            <FontAwesome6 name="trash-can" size={14} color="#e74c3c" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  imageContainer: {
    marginRight: 12,
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 10,
    backgroundColor: '#f0f0f0',
  },
  iconPlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  details: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  categoryLabel: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  rightSection: {
    alignItems: 'flex-end',
    justifyContent: 'center', // จัดให้อยู่กึ่งกลางแนวตั้งเพราะไม่มีเวลาแล้ว
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4, // ขยับนิดนึงเผื่อปุ่มลบ
  },
  deleteBtn: {
    padding: 4,
  }
});