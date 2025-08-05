import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";

const PropertyDetailScreen = ({ route, navigation }: any) => {
  const { property } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Property Details</Text>

      <View style={styles.detail_box}>
        <Text style={styles.heading}>Title:</Text>
        <Text style={styles.value}>{property.title}</Text>
      </View>

      <View style={styles.detail_box}>
        <Text style={styles.heading}>Description:</Text>
        <Text style={styles.value}>{property.description}</Text>
      </View>

      <View style={styles.detail_box}>
        <Text style={styles.heading}>Price:</Text>
        <Text style={styles.value}>${property.price}</Text>
      </View>

      <View style={styles.detail_box}>
        <Text style={styles.heading}>Location:</Text>
        <Text style={styles.value}>{property.location}</Text>
      </View>

      <View style={styles.detail_box}>
        <Text style={styles.heading}>Owner ID:</Text>
        <Text style={styles.value}>{property.ownerId}</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    padding: 20,
    alignItems: "center",
  },
  label: {
    fontSize: 28,
    color: "blue",
    marginBottom: 20,
  },
  detail_box: {
    width: "100%",
    marginBottom: 10,
    backgroundColor: "#cadcee9a", 
    padding: 15,
    borderRadius: 6,
  },
  heading: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2f3542",
  },
  value: {
    fontSize: 16,
    color: "#57606f",
    marginTop: 4,
  },
});

export default PropertyDetailScreen;
