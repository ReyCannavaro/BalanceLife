import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { LayoutDashboard, PlusCircle, BrainCircuit } from 'lucide-react-native';

import Dashboard from '../screens/Dashboard';
import AddActivity from '../screens/AddActivity';
import AIInsight from '../screens/AIInsight';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator 
        screenOptions={{ 
          headerShown: false,
          tabBarActiveTintColor: '#4CAF50',
          tabBarInactiveTintColor: 'gray',
          tabBarStyle: { paddingBottom: 5, height: 60 }
        }}
      >
        <Tab.Screen 
          name="Dashboard" 
          component={Dashboard} 
          options={{
            tabBarLabel: 'Beranda',
            tabBarIcon: ({ color }) => <LayoutDashboard color={color} size={24} />,
          }}
        />
        <Tab.Screen 
          name="Tambah" 
          component={AddActivity} 
          options={{
            tabBarLabel: 'Input',
            tabBarIcon: ({ color }) => <PlusCircle color={color} size={24} />,
          }}
        />
        <Tab.Screen 
          name="Insight" 
          component={AIInsight} 
          options={{
            tabBarLabel: 'AI Analisis',
            tabBarIcon: ({ color }) => <BrainCircuit color={color} size={24} />,
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}