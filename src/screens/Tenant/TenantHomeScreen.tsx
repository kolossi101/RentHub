import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import SearchScreen from './SearchScreen';
import ShortlistScreen from './ShortlistScreen';

const Tab = createBottomTabNavigator();

const TenantHomeScreen = () => {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen
        name="SearchTab"
        component={SearchScreen}
        options={{
          title: 'Search',
          tabBarIcon: ({ color, size }) => (
            <Icon name="home" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="ShortlistTab"
        component={ShortlistScreen}
        options={{
          title: 'Shortlist',
          tabBarIcon: ({ color, size }) => (
            <Icon name="checklist" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default TenantHomeScreen;
