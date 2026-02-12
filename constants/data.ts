import { FontAwesome6 } from '@expo/vector-icons';

// เพิ่ม 'Bathroom' เข้าไปใน Type
export type CategoryType = 'Living' | 'Bedroom' | 'Kitchen' | 'Office' | 'Bathroom' | 'Others';

export interface FurnitureItem {
  id: string;
  name: string;
  price: number;
  category: CategoryType;
  image: string; // URL
  date: string; // ISO String
}

export interface CategoryDef {
  id: CategoryType;
  label: string;
  icon: string;
  color: string;
}

export const CATEGORIES: CategoryDef[] = [
  {
    id: 'Living',
    label: 'ห้องนั่งเล่น',
    icon: 'couch',
    color: '#E67E22' // Orange
  },
  {
    id: 'Bedroom',
    label: 'ห้องนอน',
    icon: 'bed',
    color: '#9B59B6' // Purple
  },
  {
    id: 'Kitchen',
    label: 'ห้องครัว',
    icon: 'utensils',
    color: '#2ECC71' // Green
  },
  {
    id: 'Office',
    label: 'ทำงาน',
    icon: 'briefcase',
    color: '#3498DB' // Blue
  },
  {
    id: 'Bathroom',
    label: 'ห้องน้ำ', // New Category
    icon: 'bath',
    color: '#1ABC9C' // Turquoise
  },
  {
    id: 'Others',
    label: 'อื่นๆ',
    icon: 'box-open',
    color: '#7f8c8d' // Gray
  },
];