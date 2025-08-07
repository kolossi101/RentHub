import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import PropertyDetailScreen from '../screens/Shared/PropertyDetailScreen';
import TenantHomeScreen from '../screens/Tenant/TenantHomeScreen';
import ShortlistScreen from '../screens/Tenant/ShortListScreen';
import SearchScreen from '../screens/Shared/SearchScreen';
import RequestScreen from '../screens/Tenant/RequestScreen';
import { TouchableOpacity, Text } from 'react-native';
import { signOut } from 'firebase/auth';
import { firebaseAuth } from '../config/FirebaseConfig';

const Stack = createNativeStackNavigator();

const TenantStack = () => {
  const handleSignOut = async () => {
    try {
      await signOut(firebaseAuth);
    } catch (error) {
      console.error('Sign-out error:', error);
    }
  };
  return (
    <Stack.Navigator
      screenOptions={{
        headerRight: () => (
          <TouchableOpacity onPress={handleSignOut}>
            <Text style={{ color: 'red', fontWeight: 'bold', marginRight: 10 }}>
              Sign Out
            </Text>
          </TouchableOpacity>
        ),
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
