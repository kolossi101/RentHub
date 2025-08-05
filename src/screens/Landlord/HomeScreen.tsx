import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import React from "react";
import Icon from "react-native-vector-icons/MaterialIcons";
import MyPropertiesScreen from "./MyPropertiesScren";
import ViewRequestsScreen from "./ViewRequestsScreen"; // Just a dummy screen

const Tab = createBottomTabNavigator();

const HomeScreen = () => {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen
        name="MyPropertiesTab"
        component={MyPropertiesScreen}
        options={{
          title: "My Properties",
          tabBarIcon: ({ color, size }) => (
            <Icon name="home" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="RequestsTab"
        component={ViewRequestsScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="inbox" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default HomeScreen;
