import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import {
  doc,
  getDoc,
  updateDoc,
} from "firebase/firestore";
import { firebaseDB } from "../../config/FirebaseConfig";

const EditPropertyScreen = ({ route, navigation }: any) => {
  const { propertyId } = route.params;
  const [property, setProperty] = useState({
    title: "",
    description: "",
    price: "",
    location: "",
  });

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const ref = doc(firebaseDB, "properties", propertyId);
        const docSnap = await getDoc(ref);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setProperty({
            title: data.title,
            description: data.description,
            price: data.price.toString(),
            location: data.location,
          });
        } else {
          Alert.alert("Error", "Property not found.");
        }
      } catch (error) {
        console.error("Error loading property:", error);
        Alert.alert("Error", "Failed to load property.");
      }
    };
    fetchProperty();
  }, [propertyId]);

  const handleUpdate = async () => {
    try {
      const ref = doc(firebaseDB, "properties", propertyId);
      await updateDoc(ref, {
        ...property,
        price: parseFloat(property.price),
      });
      Alert.alert("Success", "Property updated.");
      navigation.goBack();
    } catch (error) {
      console.error("Update failed:", error);
      Alert.alert("Error", "Update failed.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Edit Property</Text>

      <TextInput style={styles.input} placeholder="Title" value={property.title} onChangeText={(text) => setProperty({ ...property, title: text })} />
      <TextInput style={styles.input} placeholder="Description" value={property.description} onChangeText={(text) => setProperty({ ...property, description: text })} />
      <TextInput style={styles.input} placeholder="Price" value={property.price} keyboardType="numeric" onChangeText={(text) => setProperty({ ...property, price: text })} />
      <TextInput style={styles.input} placeholder="Location" value={property.location} onChangeText={(text) => setProperty({ ...property, location: text })} />

      <TouchableOpacity style={styles.button} onPress={handleUpdate}>
        <Text style={styles.buttonText}>Save Changes</Text>
      </TouchableOpacity>
    </View>
  );
};

export default EditPropertyScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 20 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, marginBottom: 12, borderRadius: 6 },
  button: { backgroundColor: "#10ac84", padding: 15, borderRadius: 6, alignItems: "center" },
  buttonText: { color: "white", fontSize: 18, fontWeight: "600" },
});
