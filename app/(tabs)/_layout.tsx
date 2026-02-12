import { Tabs } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#2c3e50',
        tabBarInactiveTintColor: '#95a5a6',
        tabBarStyle: {
          paddingBottom: 20,
          height: 70,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          paddingBottom: 5,
          fontFamily: 'System',
        }
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'หน้าหลัก', // Dashboard
          tabBarIcon: ({ color }) => <FontAwesome6 name="chart-pie" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="add"
        options={{
          title: 'เพิ่มรายการ', // Add Item
          tabBarIcon: ({ color }) => <FontAwesome6 name="circle-plus" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="manage"
        options={{
          title: 'ประวัติ', // History/Manage
          tabBarIcon: ({ color }) => <FontAwesome6 name="list-ul" size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}