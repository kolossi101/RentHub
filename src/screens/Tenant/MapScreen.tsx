import React, { useEffect, useState } from "react";
import { View, StyleSheet, Text, Alert } from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import * as Location from "expo-location";
import { firebaseDB } from "../../config/FirebaseConfig";
import { collection, getDocs } from "firebase/firestore";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

type Property = {
  id: string;
  title: string;
  address: string;
  latitude: number;
  longitude: number;
  description: string;
  price: number;
  location: string;
  ownerId: string;
};

const MapScreen: React.FC<NativeStackScreenProps<any>> = ({ navigation }) => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [region, setRegion] = useState<any>(null);

  const geocodeAddress = async (
    address: string
  ): Promise<{ lat: number; lng: number } | null> => {
    try {
      const results = await Location.geocodeAsync(address);
      if (results.length > 0) {
        return {
          lat: results[0].latitude,
          lng: results[0].longitude,
        };
      }
      return null;
    } catch (error) {
      console.error("Geocoding failed:", error);
      return null;
    }
  };

  const fetchProperties = async () => {
    try {
      const snapshot = await getDocs(collection(firebaseDB, "properties"));
      const list: Property[] = [];

      for (const docSnap of snapshot.docs) {
        const data = docSnap.data();
        if (data.location) {
          const geo = await geocodeAddress(data.location);
          if (geo) {
            list.push({
              id: docSnap.id,
              title: data.title || "Untitled Property",
              address: data.location,
              latitude: geo.lat,
              longitude: geo.lng,
              description: data.description || "No description provided",
              price: data.price || 0,
              location: data.location, // original address
              ownerId: data.ownerId || "Unknown",
            });
          }
        }
      }

      setProperties(list);
    } catch (error) {
      console.error("Error fetching properties:", error);
      Alert.alert("Error", "Could not load properties.");
    }
  };

  const getUserLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission denied", "Location permission is required.");
      return;
    }

    const location = await Location.getCurrentPositionAsync({});
    setRegion({
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
      latitudeDelta: 0.05,
      longitudeDelta: 0.05,
    });
  };

  useEffect(() => {
    getUserLocation();
    fetchProperties();
  }, []);

  if (!region) {
    return (
      <View style={styles.loading}>
        <Text style={styles.loadingText}>Loading map data...</Text>
      </View>
    );
  }

  return (
    <MapView
      style={styles.map}
      provider={PROVIDER_GOOGLE}
      region={region}
      showsUserLocation
    >
      {properties.map((property) => (
        <Marker
          key={property.id}
          coordinate={{
            latitude: property.latitude,
            longitude: property.longitude,
          }}
          title={property.title}
          description={property.address}
          onPress={() =>
            navigation.navigate("PropertyDetailScreen", {
              property,
            })
          }
        />
      ))}
    </MapView>
  );
};

export default MapScreen;

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    fontSize: 18,
    color: "#10ac84",
    fontWeight: "bold",
  },
});
