import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { firebaseDB } from '../../config/FirebaseConfig';
import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { userAuthentication } from '../../config/userAuthentication';

const ListPropertyScreen = () => {
  const { user } = userAuthentication();
  console.log(JSON.stringify(user));
  // Instead, use a placeholder
  //const placeholderUserId = 'demo-user-123';

  const [property, setProperty] = useState({
    title: '',
    description: '',
    price: '',
    location: '',
  });

  const handleListProperty = async () => {
    if (
      !property.title ||
      !property.description ||
      !property.price ||
      !property.location
    ) {
      Alert.alert('Validation Error', 'Please fill out all fields.');
      return;
    }

    if (!user?.uid) {
      Alert.alert('Error', 'User not authenticated. Please sign in again.');
      return;
    }

    console.log(`List property user id: ${user?.uid}`);

    try {
      await addDoc(collection(firebaseDB, 'properties'), {
        ...property,
        price: parseFloat(property.price),
        ownerId: user?.uid,
        isActive: true,
        createdAt: Timestamp.now(),
      });
      Alert.alert('Success', 'Property listed successfully!');
      setProperty({ title: '', description: '', price: '', location: '' });
    } catch (error) {
      console.error('Error listing property:', error);
      Alert.alert('Error', 'Failed to list property. Please try again.');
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

      <TouchableOpacity style={styles.button} onPress={handleListProperty}>
        <Text style={styles.buttonText}>Submit Property</Text>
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
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});
