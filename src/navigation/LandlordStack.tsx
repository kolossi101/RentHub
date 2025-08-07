import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import EditPropertyScreen from '../screens/Landlord/EditPropertyScreen';
import HomeScreen from '../screens/Landlord/HomeScreen';
import ListPropertyScreen from '../screens/Landlord/ListPropertyScreen';
import SearchScreen from '../screens/Shared/SearchScreen';
import PropertyDetailScreen from '../screens/Shared/PropertyDetailScreen';
import { TouchableOpacity, Text } from 'react-native';
import { signOut } from 'firebase/auth';
import { firebaseAuth } from '../config/FirebaseConfig';

const Stack = createNativeStackNavigator();

const LandlordStack = () => {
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
        name="LandlordHome"
        component={HomeScreen}
        options={{ title: 'Landlord Dashboard' }}
      />
      <Stack.Screen
        name="ListProperty"
        component={ListPropertyScreen}
        options={{ title: 'List Property' }}
      />
      <Stack.Screen
        name="EditProperty"
        component={EditPropertyScreen}
        options={{ title: 'Edit Property' }}
      />
      <Stack.Screen
        name="SearchScreen"
        component={SearchScreen}
        options={{ title: 'Search Properties' }}
      />

      <Stack.Screen
        name="PropertyDetailScreen"
        component={PropertyDetailScreen}
        options={{ title: 'Property Details' }}
      />
    </Stack.Navigator>
  );
};

export default LandlordStack;
