import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { firebaseDB } from "../../config/FirebaseConfig";
import { collection, getDocs, doc, deleteDoc } from "firebase/firestore";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { getAuth } from "firebase/auth";
import { useFocusEffect } from "@react-navigation/native";

const ShortlistScreen: React.FC<NativeStackScreenProps<any>> = ({ navigation }) => {
  const [ownerID, setOwnerID] = useState<string | null>(null);
  const [shortlistedProperties, setShortlistedProperties] = useState<any[]>([]);

  useEffect(() => {
    const auth = getAuth();
    const user = auth.currentUser;
    if (user) {
      setOwnerID(user.uid);
    } else {
      Alert.alert("Authentication Error", "User not logged in");
    }
  }, []);

 useFocusEffect(
  React.useCallback(() => {
    if (ownerID) {
      fetchShortlistedProperties();
    }
  }, [ownerID])
);

  const fetchShortlistedProperties = async () => {
    try {
      const propertiesCol = collection(firebaseDB, "shortlist", ownerID!, "properties");
      const propertySnapshots = await getDocs(propertiesCol);

      const propertiesList = propertySnapshots.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setShortlistedProperties(propertiesList);
    } catch (error) {
      Alert.alert("Error", "Failed to load shortlisted properties");
      console.error("Fetch shortlist error:", error);
    }
  };

  const handleRemove = async (propertyId: string) => {
    try {
      await deleteDoc(doc(firebaseDB, "shortlist", ownerID!, "properties", propertyId));
      setShortlistedProperties((prev) =>
        prev.filter((property) => property.id !== propertyId)
      );
      Alert.alert("Removed", "Property removed from your shortlist");
    } catch (error) {
      Alert.alert("Error", "Failed to remove property");
      console.error("Remove shortlist error:", error);
    }
  };

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("PropertyDetailScreen", { property: item })}
    >
      <Text style={styles.title}>{item.title}</Text>
      <Text>Price: {item.price}</Text>
      <Text>Location: {item.location}</Text>

      <TouchableOpacity
        style={styles.removeButton}
        onPress={() => handleRemove(item.id)}
      >
        <Text style={styles.removeButtonText}>Remove</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  if (!ownerID) {
    return (
      <View style={styles.centered}>
        <Text style={styles.emptyText}>Please log in to view your shortlist.</Text>
      </View>
    );
  }

  if (shortlistedProperties.length === 0) {
    return (
      <View style={styles.centered}>
        <Text style={styles.emptyText}>No properties shortlisted yet.</Text>
      </View>
    );
  }

  return (
    <FlatList
      contentContainerStyle={styles.container}
      data={shortlistedProperties}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  card: {
    backgroundColor: "#cadcee9a",
    padding: 15,
    borderRadius: 6,
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 6,
  },
  removeButton: {
    marginTop: 10,
    backgroundColor: "#ff4757",
    paddingVertical: 6,
    borderRadius: 4,
    alignSelf: "flex-start",
    paddingHorizontal: 10,
  },
  removeButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: "#888",
  },
});

export default ShortlistScreen;
