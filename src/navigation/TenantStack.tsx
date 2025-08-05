import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import PropertyDetailScreen from "../screens/Shared/PropertyDetailScreen";
import TenantHomeScreen from "../screens/Tenant/TenantHomeScreen";
import ShortlistScreen from "../screens/Tenant/ShortListScreen";
import SearchScreen from "../screens/Shared/SearchScreen";
const Stack = createNativeStackNavigator();

const TenantStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="TenantHome"
        component={TenantHomeScreen}
        options={{ title: "Tenant Dashboard" }}
      />

      <Stack.Screen
        name="PropertyDetailScreen"
        component={PropertyDetailScreen}
        options={{ title: "Property Details" }}
      />
      <Stack.Screen
        name="ShortlistScreen"
        component={ShortlistScreen}
        options={{ title: "Shortlisted Properties" }}
      />

      <Stack.Screen
        name="SearchScreen"
        component={SearchScreen}
        options={{ title: "Search Properties" }}
      />
    </Stack.Navigator>
  );
};

export default TenantStack;
