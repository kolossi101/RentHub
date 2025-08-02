import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import HomeScreen from '../screens/auth/HomeScreen';

const Stack = createNativeStackNavigator();

const LandlordStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="LandlordHome"
        component={HomeScreen}
        options={{ title: 'Landlord Dashboard' }}
      />
      {/* To do: Add screens like ListProperty, ViewRequests, etc. */}
    </Stack.Navigator>
  );
};

export default LandlordStack;
