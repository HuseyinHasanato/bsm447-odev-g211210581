import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  StyleSheet,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import ListeScreen from './src/screens/ListeScreen';
import KaydedilenlerScreen from './src/screens/KaydedilenlerScreen';
import DetayScreen from './src/screens/DetayScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function MainTabs({ navigation }) {
  const [menuVisible, setMenuVisible] = useState(false);

  const navigateFromMenu = (routeName) => {
    setMenuVisible(false);
    navigation.navigate('MainTabs', { screen: routeName });
  };

  const renderMenuButton = () => (
    <TouchableOpacity
      onPress={() => setMenuVisible(true)}
      style={styles.menuBtn}
      accessibilityLabel="Menüyü aç"
    >
      <Ionicons name="menu" size={26} color="#222" />
    </TouchableOpacity>
  );

  return (
    <>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarActiveTintColor: '#c0392b',
          tabBarInactiveTintColor: '#777',
          headerRight: renderMenuButton,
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

      <Modal
        visible={menuVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setMenuVisible(false)}>
          <View style={styles.backdrop}>
            <TouchableWithoutFeedback onPress={() => {}}>
              <View style={styles.menuBox}>
                <Text style={styles.menuTitle}>Menü</Text>

                <TouchableOpacity
                  style={styles.menuItem}
                  onPress={() => navigateFromMenu('Liste')}
                >
                  <Ionicons name="restaurant-outline" size={20} color="#c0392b" />
                  <Text style={styles.menuItemText}>Liste</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.menuItem}
                  onPress={() => navigateFromMenu('Kaydedilenler')}
                >
                  <Ionicons name="bookmark-outline" size={20} color="#27ae60" />
                  <Text style={styles.menuItemText}>Kaydedilenler</Text>
                </TouchableOpacity>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </>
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

const styles = StyleSheet.create({
  menuBtn: {
    marginRight: 14,
    padding: 4,
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    paddingTop: 58,
    paddingRight: 14,
  },
  menuBox: {
    width: 210,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 10,
    elevation: 6,
  },
  menuTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#777',
    paddingHorizontal: 14,
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  menuItemText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#222',
  },
});