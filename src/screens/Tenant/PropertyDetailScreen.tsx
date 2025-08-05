import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, Alert } from "react-native";
import { doc, getDoc } from "firebase/firestore";
import { firebaseDB } from "../../config/FirebaseConfig";

const PropertyDetailScreen = ({ route, navigation }: any) => {
  const { property } = route.params;
  const [ownerEmail, setOwnerEmail] = useState<string | null>(null);
  const [loadingEmail, setLoadingEmail] = useState(true);

  useEffect(() => {
    const fetchOwnerEmail = async () => {
      try {
        const userDocRef = doc(firebaseDB, "Users", property.ownerId);
        const userDocSnap = await getDoc(userDocRef);

        if (userDocSnap.exists()) {
          const userData = userDocSnap.data();
          setOwnerEmail(userData.email || "No email found");
        } else {
          setOwnerEmail("User not found");
        }
      } catch (error) {
        console.error("Error fetching owner email:", error);
        setOwnerEmail("Error loading email");
      } finally {
        setLoadingEmail(false);
      }
    };

    fetchOwnerEmail();
  }, [property.ownerId]);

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
        <Text style={styles.heading}>Owner Email:</Text>
        {loadingEmail ? (
          <Text style={styles.value}>Loading...</Text>
        ) : (
          <Text style={styles.value}>{ownerEmail}</Text>
        )}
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
