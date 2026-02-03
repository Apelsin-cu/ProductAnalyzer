import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import SearchScreen from './src/screens/SearchScreen';
import DailyStatsScreen from './src/screens/DailyStatsScreen';
import { databaseService, initDatabase } from './src/services/databaseService';

const Tab = createBottomTabNavigator();

export default function App() {
  useEffect(() => {
    // Инициализируем базу данных при запуске приложения
    initDatabase().catch((error) => {
      console.error('Failed to initialize database:', error);
    });
  }, []);

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: '#1976d2',
          tabBarInactiveTintColor: '#999',
          tabBarStyle: {
            backgroundColor: '#fff',
            borderTopWidth: 1,
            borderTopColor: '#e0e0e0',
            paddingBottom: 4,
            paddingTop: 4,
            height: 56,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            marginBottom: 2,
          },
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: keyof typeof MaterialCommunityIcons.glyphMap = 'magnify';

            if (route.name === 'Search') {
              iconName = focused ? 'magnify' : 'magnify';
            } else if (route.name === 'Daily') {
              iconName = focused ? 'chart-line' : 'chart-line';
            }

            return (
              <MaterialCommunityIcons name={iconName} size={size} color={color} />
            );
          },
        })}
      >
        <Tab.Screen
          name="Search"
          component={SearchScreen}
          options={{
            tabBarLabel: 'Поиск',
            headerShown: false,
          }}
        />
        <Tab.Screen
          name="Daily"
          component={DailyStatsScreen}
          options={{
            tabBarLabel: 'Статистика',
            headerShown: false,
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
