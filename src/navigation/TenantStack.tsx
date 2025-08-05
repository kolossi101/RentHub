import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import SearchScreen from '../screens/Tenant/SearchScreen';
import TenantHomeScreen from '../screens/Tenant/TenantHomeScreen';
import PropertyDetailScreen from '../screens/Tenant/PropertyDetailScreen';

const Stack = createNativeStackNavigator();

const TenantStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="TenantHome"
        component={TenantHomeScreen}
        options={{ title: 'Tenant Dashboard' }}
      />
      <Stack.Screen
        name="Search"
        component={SearchScreen}
        options={{ title: 'Tenant Dashboard' }}
      />
      <Stack.Screen
        name="PropertyDetail"
        component={PropertyDetailScreen}
        options={{ title: 'Property Details' }}
      />
      {/* To do: Add screens like PropertyDetails, Shortlist, etc. */}
    </Stack.Navigator>
  );
};

export default TenantStack;
