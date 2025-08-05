import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import {
  ref,
  deleteObject,
  uploadBytesResumable,
  getDownloadURL,
} from "firebase/storage";
import { firebaseDB } from "../../config/FirebaseConfig";
import { storage } from "../../config/FirebaseConfig";

const EditPropertyScreen = ({ route, navigation }: any) => {
  const { propertyId } = route.params;
  const [property, setProperty] = useState({
    title: "",
    description: "",
    price: "",
    location: "",
    imageUrl: "",
  });
  const [newImage, setNewImage] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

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
            imageUrl: data.imageUrl || "",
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

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images", "videos"],
      allowsEditing: false,
      quality: 1,
    });

    if (!result.canceled) {
      const selectedUri = result.assets[0].uri;
      setNewImage(selectedUri);
    }
  };

  const uploadImage = async (uri: string): Promise<string> => {
    const response = await fetch(uri);
    const blob = await response.blob();
    const filename = uri.substring(uri.lastIndexOf("/") + 1);
    const storageRef = ref(storage, `property_images/${propertyId}_${filename}`);
    const uploadTask = uploadBytesResumable(storageRef, blob);

    return new Promise((resolve, reject) => {
      uploadTask.on(
        "state_changed",
        null,
        (error) => reject(error),
        async () => {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          resolve(downloadURL);
        }
      );
    });
  };

  const deleteOldImage = async () => {
    if (!property.imageUrl) return;
    const path = property.imageUrl.split("%2F")[1].split("?")[0]; // extract filename
    const imageRef = ref(storage, `property_images/${path}`);
    try {
      await deleteObject(imageRef);
    } catch (error) {
      console.warn("Old image not deleted:", error); // log but continue
    }
  };

  const handleUpdate = async () => {
    try {
      setUploading(true);
      const ref = doc(firebaseDB, "properties", propertyId);

      let updatedImageUrl = property.imageUrl;

      if (newImage) {
        await deleteOldImage();
        updatedImageUrl = await uploadImage(newImage);
      }

      await updateDoc(ref, {
        ...property,
        price: parseFloat(property.price),
        imageUrl: updatedImageUrl,
      });

      Alert.alert("Success", "Property updated.");
      navigation.goBack();
    } catch (error) {
      console.error("Update failed:", error);
      Alert.alert("Error", "Update failed.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Edit Property</Text>

      {property.imageUrl || newImage ? (
        <Image
          source={{ uri: newImage || property.imageUrl }}
          style={styles.imagePreview}
        />
      ) : (
        <Text style={{ marginBottom: 8 }}>No image uploaded</Text>
      )}

      <TouchableOpacity style={styles.imageBtn} onPress={pickImage}>
        <Text style={styles.imageBtnText}>Choose New Image</Text>
      </TouchableOpacity>

      <TextInput
        style={styles.input}
        placeholder="Title"
        value={property.title}
        onChangeText={(text) => setProperty({ ...property, title: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Description"
        value={property.description}
        onChangeText={(text) => setProperty({ ...property, description: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Price"
        keyboardType="numeric"
        value={property.price}
        onChangeText={(text) => setProperty({ ...property, price: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Location"
        value={property.location}
        onChangeText={(text) => setProperty({ ...property, location: text })}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleUpdate}
        disabled={uploading}
      >
        <Text style={styles.buttonText}>
          {uploading ? "Updating..." : "Save Changes"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default EditPropertyScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 20 },
  imagePreview: {
    width: "100%",
    height: 180,
    marginBottom: 12,
    borderRadius: 8,
  },
  imageBtn: {
    backgroundColor: "#0984e3",
    padding: 10,
    borderRadius: 6,
    alignItems: "center",
    marginBottom: 12,
  },
  imageBtnText: {
    color: "#fff",
    fontWeight: "600",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 12,
    borderRadius: 6,
  },
  button: {
    backgroundColor: "#10ac84",
    padding: 15,
    borderRadius: 6,
    alignItems: "center",
  },
  buttonText: { color: "white", fontSize: 18, fontWeight: "600" },
});
