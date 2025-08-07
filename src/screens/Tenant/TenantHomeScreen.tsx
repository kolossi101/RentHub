import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialIcons';
import SearchScreen from '../Shared/SearchScreen';
import MapScreen from './MapScreen';
import ShortlistScreen from './ShortListScreen';
import MyRequestsScreen from './MyRequestsScreen';

const Tab = createBottomTabNavigator();

const TenantHomeScreen = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: true,
        tabBarActiveTintColor: '#0D1B2A',
        tabBarInactiveTintColor: '#E0E1DD',
      }}
    >
      <Tab.Screen
        name="Search Properties"
        component={SearchScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="search" size={size} color={color} />
          ),
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="Map Screen"
        component={MapScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="map" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Shortlist"
        component={ShortlistScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="favorite" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="My Requests"
        component={MyRequestsScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="send" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default TenantHomeScreen;
