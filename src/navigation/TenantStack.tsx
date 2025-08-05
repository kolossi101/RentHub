import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import SearchScreen from "../screens/Tenant/SearchScreen";
import PropertyDetailScreen from "../screens/Tenant/PropertyDetailScreen";
import TenantHomeScreen from "../screens/Tenant/TenantHomeScreen";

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
      {/* To do: Add screens like PropertyDetails, Shortlist, etc. */}
    </Stack.Navigator>
  );
};

export default TenantStack;
