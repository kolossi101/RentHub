import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { firebaseDB, storage } from '../../config/FirebaseConfig';
import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { ref, getDownloadURL, uploadBytesResumable } from 'firebase/storage';
import { userAuthentication } from '../../config/userAuthentication';

const ListPropertyScreen = () => {
  const { user } = userAuthentication();
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const [property, setProperty] = useState({
    title: '',
    description: '',
    price: '',
    location: '',
  });

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images', 'videos'],
      allowsEditing: false,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const uploadImageToStorage = async (uri: string, fileName: string) => {
    try {
      const response = await fetch(uri);
      const blob = await response.blob();

      const imageRef = ref(storage, `property_images/${fileName}`);
      await uploadBytesResumable(imageRef, blob);

      const downloadURL = await getDownloadURL(imageRef);
      return downloadURL;
    } catch (error) {
      console.error('Upload failed:', error);
      throw error;
    }
  };

  const handleListProperty = async () => {
    const { title, description, price, location } = property;

    if (!title || !description || !price || !location || !imageUri) {
      Alert.alert(
        'Validation Error',
        'Please fill all fields and upload an image.'
      );
      return;
    }

    if (!user?.uid) {
      Alert.alert('Error', 'User not authenticated.');
      return;
    }

    try {
      setUploading(true);
      const fileName = imageUri.substring(imageUri.lastIndexOf('/') + 1);
      const imageUrl = await uploadImageToStorage(imageUri, fileName);

      await addDoc(collection(firebaseDB, 'properties'), {
        title,
        description,
        price: parseFloat(price),
        location,
        imageUrl,
        ownerId: user.uid,
        isActive: true,
        createdAt: Timestamp.now(),
      });

      setProperty({ title: '', description: '', price: '', location: '' });
      setImageUri(null);
      Alert.alert('Success', 'Property listed successfully!');
    } catch (error) {
      console.error('Listing failed:', error);
      Alert.alert('Error', 'Failed to list property.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>List a New Property</Text>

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

      <TouchableOpacity style={styles.uploadButton} onPress={pickImage}>
        <Text style={styles.buttonText}>Choose Property Image</Text>
      </TouchableOpacity>

      {imageUri && (
        <Image source={{ uri: imageUri }} style={styles.imagePreview} />
      )}

      <TouchableOpacity
        style={[styles.button, uploading && { backgroundColor: '#ccc' }]}
        onPress={handleListProperty}
        disabled={uploading}
      >
        <Text style={styles.buttonText}>
          {uploading ? 'Uploading...' : 'Submit Property'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default ListPropertyScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#10ac84',
    padding: 15,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 10,
  },
  uploadButton: {
    backgroundColor: '#0984e3',
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  imagePreview: {
    width: '100%',
    height: 200,
    borderRadius: 6,
    marginVertical: 12,
    borderWidth: 1,
    borderColor: '#ccc',
  },
});
