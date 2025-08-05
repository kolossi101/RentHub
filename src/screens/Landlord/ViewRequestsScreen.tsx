import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import {
  collection,
  getDocs,
  query,
  where,
  updateDoc,
  doc,
} from "firebase/firestore";
import { firebaseDB } from "../../config/FirebaseConfig";
import { userAuthentication } from "../../config/userAuthentication";
const dummyLandlordId = "demo-user-123";

const ViewRequestsScreen = () => {
  const [requests, setRequests] = useState<any[]>([]);
  const [properties, setProperties] = useState<any[]>([]);
  const { user } = userAuthentication();

  const fetchData = async () => {
    try {
      if (!user?.uid) {
        Alert.alert('Error', 'User not authenticated. Please sign in again.');
        return;
      }

      const propertySnapshot = await getDocs(
        query(
          collection(firebaseDB, 'properties'),
          where('ownerId', '==', user?.uid)
        )
      );

      const propertyList: any[] = [];
      const propertyIds: string[] = [];

      propertySnapshot.forEach((docSnap) => {
        propertyList.push({ id: docSnap.id, ...docSnap.data() });
        propertyIds.push(docSnap.id);
      });

      setProperties(propertyList);

      if (propertyIds.length === 0) {
        setRequests([]);
        return;
      }

      const requestSnapshot = await getDocs(
        query(
          collection(firebaseDB, 'requests'),
          where('propertyId', 'in', propertyIds)
        )
      );

      const requestList = requestSnapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      }));

      setRequests(requestList);
    } catch (error) {
      console.error('Error loading data:', error);
      Alert.alert('Error', 'Could not load requests.');
    }
  };

  const updateStatus = async (requestId: string, status: string) => {
    try {
      await updateDoc(doc(firebaseDB, 'requests', requestId), {
        status,
      });
      fetchData();
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  useEffect(() => {
    if (user?.uid) {
      fetchData();
    }
  }, [user?.uid]);

  const renderItem = ({ item }: { item: any }) => {
    const property = properties.find((p) => p.id === item.propertyId);
    const isPending = item.status === "pending";

    return (
      <View style={styles.card}>
        <Text style={styles.title}>
          Property: {property ? property.title : 'Unknown'}
        </Text>
        <Text style={styles.detail}>Message: {item.message}</Text>
        <Text style={styles.detail}>Status: {item.status}</Text>

        {isPending && (
          <View style={styles.actionRow}>
          <TouchableOpacity onPress={() => updateStatus(item.id, 'approved')}>
              <Text style={styles.approve}>Approve</Text>
            </TouchableOpacity>
          <TouchableOpacity onPress={() => updateStatus(item.id, 'denied')}>
              <Text style={styles.deny}>Deny</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Your Requests</Text>
      </View>
      <FlatList
        data={requests}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={<Text>No requests found.</Text>}
      />
    </View>
  );
};

export default ViewRequestsScreen;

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
    backgroundColor: "#f1f2f6",
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  title: {
    fontWeight: "bold",
    fontSize: 16,
  },
  detail: {
    marginTop: 4,
    fontSize: 14,
  },
  actionRow: {
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  approve: {
    color: "#10ac84",
    fontWeight: "600",
  },
  deny: {
    color: "red",
    fontWeight: "600",
  },
});
