import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { IntroScreen } from '../screens/IntroScreen';
import { MyDayScreen } from '../screens/MyDayScreen';
import { HealthOverviewScreen } from '../screens/HealthOverviewScreen';
import { CalendarScreen } from '../screens/CalendarScreen';
import { View, Text } from 'react-native';
import { Colors } from '../constants/theme';
import Ionicons from '@expo/vector-icons/Ionicons';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const Placeholder = ({ name }: { name: string }) => (
  <View style={{ flex: 1, backgroundColor: Colors.background, justifyContent: 'center', alignItems: 'center' }}>
    <Text style={{ color: 'white' }}>{name} Screen</Text>
  </View>
);

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#000000',
          borderTopWidth: 0,
          height: 100,
          paddingBottom: 30,
          paddingTop: 10,
          borderTopColor: 'transparent',
        },
        tabBarShowLabel: false,
        tabBarActiveTintColor: '#000000',
        tabBarInactiveTintColor: '#8E8E93',
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'My Day') iconName = focused ? 'sunny' : 'sunny-outline';
          else if (route.name === 'Health') iconName = focused ? 'heart' : 'heart-outline';
          else if (route.name === 'Calendar') iconName = focused ? 'calendar' : 'calendar-outline';
          else iconName = focused ? 'settings' : 'settings-outline';
          
          return (
            <View className={`w-14 h-14 rounded-full items-center justify-center ${focused ? 'bg-white' : 'bg-transparent'}`}>
              <Ionicons name={iconName as any} size={24} color={color} />
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="My Day" component={MyDayScreen} />
      <Tab.Screen name="Health" component={HealthOverviewScreen} />
      <Tab.Screen name="Calendar" component={CalendarScreen} />
      <Tab.Screen name="Settings">
        {() => <Placeholder name="Settings" />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

export function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Intro" component={IntroScreen} />
        <Stack.Screen name="Main" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
