import { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { firebaseDB } from '../../config/FirebaseConfig';
import { firebaseAuth } from '../../config/FirebaseConfig';
import { useFocusEffect } from '@react-navigation/native';

const MyRequestsScreen = () => {
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [UID, setUID] = useState<string | null>(null);

  const getMyRequests = async () => {
    setLoading(true);

    try {
      const q = query(
        collection(firebaseDB, 'rentalRequests'),
        where('tenantId', '==', UID)
      );

      const snapshot = await getDocs(q);

      const reqList = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      }));

      setRequests(reqList);
    } catch (error) {
      console.error('Error fetching your requests:', error);
      Alert.alert('Error', 'Could not load your rental requests.');
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      const getUID = firebaseAuth.currentUser?.uid;

      if (getUID) {
        setUID(getUID);
        getMyRequests();
      }
    }, [UID])
  );

  const RequestItem = ({ item }: { item: any }) => (
    <View style={styles.card}>
      <Text style={styles.propertyTitle}>
        {item.propertyTitle || 'Unknown Property'}
      </Text>
      <Text style={styles.detail}>Phone: {item.tenantPhone}</Text>
      <Text style={styles.detail}>Email: {item.tenantEmail}</Text>
      <Text style={styles.detail}>Message: {item.message}</Text>
      <Text style={styles.status}>Status: {item.status.toUpperCase()}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator
          size="large"
          color="#1e90ff"
          style={{ marginTop: 20 }}
        />
      ) : (
        <FlatList
          data={requests}
          keyExtractor={(item) => item.id}
          renderItem={RequestItem}
          ListEmptyComponent={
            <Text style={{ textAlign: 'center', marginTop: 40 }}>
              You have not submitted any requests yet.
            </Text>
          }
        />
      )}
    </View>
  );
};

export default MyRequestsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 16,
  },
  header: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 2,
  },
  propertyTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  detail: {
    fontSize: 14,
    marginBottom: 4,
  },
  status: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 10,
  },
});
