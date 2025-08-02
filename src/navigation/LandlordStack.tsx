import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import EditPropertyScreen from "../screens/Landlord/EditPropertyScreen";
import HomeScreen from "../screens/Landlord/HomeScreen";
import ListPropertyScreen from "../screens/Landlord/ListPropertyScreen";

const Stack = createNativeStackNavigator();

const LandlordStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="LandlordHome"
        component={HomeScreen}
        options={{ title: "Landlord Dashboard" }}
      />
      <Stack.Screen
        name="ListProperty"
        component={ListPropertyScreen}
        options={{ title: "List Property" }}
      />
      <Stack.Screen
        name="EditProperty"
        component={EditPropertyScreen}
        options={{ title: "Edit Property" }}
      />
    </Stack.Navigator>
  );
};

export default LandlordStack;
