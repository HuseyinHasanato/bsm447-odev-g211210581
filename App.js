import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import ListeScreen from './src/screens/ListeScreen';
import KaydedilenlerScreen from './src/screens/KaydedilenlerScreen';
import DetayScreen from './src/screens/DetayScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: '#c0392b',
        tabBarInactiveTintColor: '#777',
        tabBarIcon: ({ focused, color, size }) => {
          let iconName = 'help-circle-outline';

          if (route.name === 'Liste') {
            iconName = focused ? 'restaurant' : 'restaurant-outline';
          } else if (route.name === 'Kaydedilenler') {
            iconName = focused ? 'bookmark' : 'bookmark-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Liste"
        component={ListeScreen}
        options={{ title: 'Türk Mutfağı' }}
      />
      <Tab.Screen
        name="Kaydedilenler"
        component={KaydedilenlerScreen}
        options={{ title: 'Kaydedilenler' }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="MainTabs"
          component={MainTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Detay"
          component={DetayScreen}
          options={{ title: 'Tarif Detayı' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}