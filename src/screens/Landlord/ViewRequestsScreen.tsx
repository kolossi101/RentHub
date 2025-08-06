import { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {
  collection,
  getDocs,
  query,
  updateDoc,
  doc,
  where,
} from 'firebase/firestore';
import { firebaseDB } from '../../config/FirebaseConfig';
import { userAuthentication } from '../../config/userAuthentication';
import { useFocusEffect } from '@react-navigation/native';

const ViewRequestsScreen = () => {
  const [requests, setRequests] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { user } = userAuthentication();

  const fetchRequests = async () => {
    if (!user?.uid) {
      Alert.alert('Error', 'You must be logged in to view requests.');
      return;
    }

    setIsLoading(true);

    try {
      const q = query(
        collection(firebaseDB, 'rentalRequests'),
        where('ownerId', '==', user.uid)
      );
      const snapshot = await getDocs(q);

      const reqList = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      }));

      setRequests(reqList);
    } catch (error) {
      console.error('Error fetching requests:', error);
      Alert.alert('Error', 'Could not load rental requests.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusUpdate = async (requestId: string, status: string) => {
    try {
      const ref = doc(firebaseDB, 'rentalRequests', requestId);
      await updateDoc(ref, { status });
      fetchRequests();
    } catch (error) {
      console.error('Error updating request status:', error);
      Alert.alert('Error', 'Failed to update status.');
    }
  };

  useFocusEffect(
    useCallback(() => {
      if (user?.uid) {
        fetchRequests();
      }
    }, [user?.uid])
  );

  const renderItem = ({ item }: { item: any }) => {
    const isPending = item.status === 'pending';

    return (
      <View style={styles.card}>
        <Text style={styles.propertyTitle}>
          {item.propertyTitle || 'Unknown Property'}
        </Text>
        <Text style={styles.detail}>{item.tenantName}</Text>
        <Text style={styles.detail}>{item.tenantPhone}</Text>
        <Text style={styles.detail}>{item.tenantEmail}</Text>
        <Text style={styles.detail}>Message: {item.message}</Text>
        <Text style={styles.status}>Status: {item.status.toUpperCase()}</Text>

        {isPending && (
          <View style={styles.actionRow}>
            <TouchableOpacity
              onPress={() => handleStatusUpdate(item.id, 'approved')}
            >
              <Text style={styles.approve}>Approve</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleStatusUpdate(item.id, 'denied')}
            >
              <Text style={styles.deny}>Deny</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Incoming Rental Requests</Text>

      {isLoading ? (
        <ActivityIndicator
          size="large"
          color="#1e90ff"
          style={{ marginTop: 20 }}
        />
      ) : (
        <FlatList
          data={requests}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          ListEmptyComponent={
            <Text style={{ textAlign: 'center', marginTop: 40 }}>
              No requests found.
            </Text>
          }
        />
      )}
    </View>
  );
};

export default ViewRequestsScreen;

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
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12,
  },
  approve: {
    color: '#10ac84',
    fontWeight: 'bold',
    fontSize: 16,
  },
  deny: {
    color: '#ff6b6b',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
