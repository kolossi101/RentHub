import { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { firebaseDB } from '../../config/FirebaseConfig';

const RequestScreen = ({ route, navigation }: any) => {
  const { property, userData } = route.params;

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    if (userData) {
      setFullName(userData.name || '');
      setPhone(userData.phone || '');
    }
  }, [userData]);

  const validateFields = () => {
    if (!fullName.trim() || !phone.trim() || !message.trim()) {
      Alert.alert('Missing Info', 'Please fill in all the fields.');
      return false;
    }
    return true;
  };

  const handleSendRequest = async () => {
    if (!validateFields()) return;

    setIsSending(true);

    try {
      const requestRef = doc(
        firebaseDB,
        'rentalRequests',
        `${userData.id}_${property.id}`
      );

      const existing = await getDoc(requestRef);
      if (existing.exists()) {
        Alert.alert(
          'Already Sent',
          'You’ve already sent a request for this property.'
        );
        setIsSending(false);
        return;
      }
      console.log('userData', userData);
      await setDoc(requestRef, {
        ownerId: property.ownerId,
        propertyId: property.id,
        propertyTitle: property.title,
        tenantId: userData.id,
        tenantEmail: userData.email,
        tenantName: fullName,
        tenantPhone: phone,
        message,
        status: 'pending',
        sentAt: new Date(),
      });

      Alert.alert(
        'Request Sent',
        'Your rental request has been sent to the landlord.'
      );
      navigation.goBack();
    } catch (error) {
      console.error('Error sending request:', error);
      Alert.alert('Error', 'Failed to send your request.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Send Rental Request</Text>

      <Text style={styles.label}>Full Name</Text>
      <TextInput
        style={styles.input}
        value={fullName}
        onChangeText={setFullName}
        placeholder="Enter your full name"
      />

      <Text style={styles.label}>Phone Number</Text>
      <TextInput
        style={styles.input}
        value={phone}
        onChangeText={setPhone}
        placeholder="Enter your phone number"
        keyboardType="phone-pad"
      />

      <Text style={styles.label}>Message to Landlord</Text>
      <TextInput
        style={[styles.input, styles.messageInput]}
        value={message}
        onChangeText={setMessage}
        placeholder="Write something about your interest..."
        multiline
        numberOfLines={6}
        textAlignVertical="top"
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleSendRequest}
        disabled={isSending}
      >
        {isSending ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Send Request</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    color: 'blue',
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  label: {
    fontWeight: '600',
    fontSize: 16,
    color: '#2f3542',
    marginTop: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ced6e0',
    borderRadius: 6,
    padding: 10,
    fontSize: 16,
    backgroundColor: '#f1f2f6',
    marginTop: 5,
  },
  messageInput: {
    minHeight: 120,
  },
  button: {
    marginTop: 25,
    backgroundColor: '#1e90ff',
    padding: 15,
    borderRadius: 6,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
});

export default RequestScreen;
