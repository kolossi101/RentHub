// screens/Landlord/MyPropertiesScreen.tsx
import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Switch,
  Alert,
  TouchableOpacity,
} from "react-native";
import {
  collection,
  doc,
  getDocs,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import { useFocusEffect } from "@react-navigation/native";
import { firebaseDB } from "../../config/FirebaseConfig";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import AntDesign from "react-native-vector-icons/AntDesign";
import Icon from "react-native-vector-icons/MaterialIcons";
import { userAuthentication } from "../../config/userAuthentication";
//const placeholderUserId = 'demo-user-123';

const MyPropertiesScreen: React.FC<NativeStackScreenProps<any>> = ({
  navigation,
}) => {
  const { user } = userAuthentication();
  const [properties, setProperties] = useState<any[]>([]);

  const fetchProperties = async () => {
    try {
      console.log("User object:", user);

      console.log("User info:");
      console.log(JSON.stringify(user?.uid));

      if (!user?.uid) {
        Alert.alert("Error", "User not authenticated. Please sign in again.");
        return;
      }

      const q = query(
        collection(firebaseDB, "properties"),
        where("ownerId", "==", user?.uid)
      );

      const snapshot = await getDocs(q);
      const items = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setProperties(items);
    } catch (error) {
      console.error("Error fetching properties:", error);
      Alert.alert("Error", "Failed to load properties.");
    }
  };

  const toggleIsActive = async (propertyId: string, currentStatus: boolean) => {
    try {
      const ref = doc(firebaseDB, "properties", propertyId);
      await updateDoc(ref, {
        isActive: !currentStatus,
      });
      fetchProperties(); // Refresh list
    } catch (err) {
      console.error("Failed to toggle status:", err);
      Alert.alert("Error", "Failed to update property status.");
    }
  };

  useFocusEffect(
    useCallback(() => {
      if (user?.uid) {
        fetchProperties();
      }
    }, [user?.uid])
  );

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      onPress={() =>
        navigation.navigate("PropertyDetailScreen", { property: item })
      }
      style={styles.card}
    >
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.description}>{item.description}</Text>
      <Text style={styles.detail}>Price: ${item.price}</Text>
      <Text style={styles.detail}>Location: {item.location}</Text>

      <View style={styles.toggleRow}>
        <Text>Status: {item.isActive ? "Active" : "Inactive"}</Text>
        <Switch
          value={item.isActive}
          onValueChange={() => toggleIsActive(item.id, item.isActive)}
        />
      </View>

      <TouchableOpacity
        style={styles.editButton}
        onPress={() =>
          navigation.navigate("EditProperty", { propertyId: item.id })
        }
      >
        <AntDesign name="edit" size={22} color="#0984e3" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>My Properties</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate("ListProperty")}
          style={styles.addButton}
        >
          <Icon name="add" size={20} color="#10ac84" />
          <Text style={styles.addText}>ADD</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={properties}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={<Text>No properties listed yet.</Text>}
      />
    </View>
  );
};

export default MyPropertiesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    alignItems: "center",
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  headerText: {
    fontSize: 20,
    fontWeight: "700",
  },
  card: {
    padding: 16,
    marginBottom: 12,
    backgroundColor: "#cadcee9a",
    borderRadius: 8,
    borderWidth: 1.5,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  addText: {
    color: "#10ac84",
    fontWeight: "600",
    fontSize: 16,
  },

  description: {
    marginTop: 4,
    fontSize: 14,
    color: "#555",
  },
  detail: {
    fontSize: 14,
    marginTop: 2,
  },
  toggleRow: {
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  editButton: {
    position: "absolute",
    top: 10,
    right: 10,
    padding: 6,
  },
});
