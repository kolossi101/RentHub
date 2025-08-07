import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import PropertyDetailScreen from '../screens/Shared/PropertyDetailScreen';
import TenantHomeScreen from '../screens/Tenant/TenantHomeScreen';
import ShortlistScreen from '../screens/Tenant/ShortListScreen';
import SearchScreen from '../screens/Shared/SearchScreen';
import RequestScreen from '../screens/Tenant/RequestScreen';

const Stack = createNativeStackNavigator();

const TenantStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#EAF4F4',
        },
        
        headerTintColor: 'black',
        headerTitleStyle: {
          fontFamily: 'Nunito_700Bold',
        },
      }}
    >
      <Stack.Screen
        name="TenantHome"
        component={TenantHomeScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="PropertyDetailScreen"
        component={PropertyDetailScreen}
        options={{ title: 'Property Details' }}
      />
      <Stack.Screen
        name="ShortlistScreen"
        component={ShortlistScreen}
        options={{ title: 'Shortlisted Properties' }}
      />

      <Stack.Screen
        name="SearchScreen"
        component={SearchScreen}
        options={{ title: 'Search Properties' }}
      />
      <Stack.Screen
        name="RequestScreen"
        component={RequestScreen}
        options={{ title: 'Send Request' }}
      />
    </Stack.Navigator>
  );
};

export default TenantStack;
