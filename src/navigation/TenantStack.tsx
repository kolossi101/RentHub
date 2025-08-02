import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import HomeScreen from '../screens/Landlord/HomeScreen';

const Stack = createNativeStackNavigator();

const TenantStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="TenantHome"
        component={HomeScreen}
        options={{ title: 'Tenant Dashboard' }}
      />
      {/* To do: Add screens like PropertyDetails, Shortlist, etc. */}
    </Stack.Navigator>
  );
};

export default TenantStack;
