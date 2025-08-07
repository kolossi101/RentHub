import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialIcons';
import MyPropertiesScreen from './MyPropertiesScreen';
import ViewRequestsScreen from './ViewRequestsScreen';
import { signOut } from 'firebase/auth';
import { firebaseAuth } from '../../config/FirebaseConfig';

const Tab = createBottomTabNavigator();

const HomeScreen = ({ navigation }: any) => {
  const handleSignOut = async () => {
    try {
      await signOut(firebaseAuth);
    } catch (error) {
      console.error('Sign-out error:', error);
    }
  };
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.searchButton}
        onPress={() => navigation.navigate('SearchScreen')}
      >
        <Icon name="search" size={20} color="#10ac84" />
        <Text style={styles.searchText}>Search Properties</Text>
      </TouchableOpacity>

      <View style={styles.tabsContainer}>
        <Tab.Navigator screenOptions={{ headerShown: false }}>
          <Tab.Screen
            name="MyPropertiesTab"
            component={MyPropertiesScreen}
            options={{
              title: 'My Properties',
              tabBarIcon: ({ color, size }) => (
                <Icon name="home" size={size} color={color} />
              ),
              headerStyle: {
                backgroundColor: '#EAF4F4',
              },
              headerRight: () => (
                <TouchableOpacity
                  onPress={handleSignOut}
                  style={{ flexDirection: 'row', padding: 15 }}
                >
                  <Text
                    style={{
                      fontFamily: 'Nunito_600SemiBold',
                      fontSize: 14,
                      paddingRight: 8,
                    }}
                  >
                    Logout
                  </Text>
                  <Icon name="logout" size={25} color="black" />
                </TouchableOpacity>
              ),
              headerTintColor: 'black',
              headerTitleStyle: {
                fontFamily: 'Nunito_700Bold',
              },
            }}
          />
          <Tab.Screen
            name="RequestsTab"
            component={ViewRequestsScreen}
            options={{
              title: 'Requests',
              tabBarIcon: ({ color, size }) => (
                <Icon name="inbox" size={size} color={color} />
              ),
            }}
          />
        </Tab.Navigator>
      </View>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  searchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    marginHorizontal: 12,
    marginTop: 14,
    borderWidth: 1,
    borderColor: '#10ac84',
    borderRadius: 8,
    backgroundColor: '#eafff4',
  },
  searchText: {
    marginLeft: 10,
    color: '#10ac84',
    fontSize: 16,
    fontWeight: '600',
  },
  tabsContainer: {
    flex: 1,
  },
});
