import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from 'react-native';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { firebaseDB } from '../../config/FirebaseConfig';
import { firebaseAuth } from '../../config/FirebaseConfig';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface UserData {
  id: string;
  email: string;
  name: string;
  role: 'landlord' | 'tenant';
  phone?: string;
}

const PropertyDetailScreen = ({ route, navigation }: any) => {
  const { property } = route.params;

  const [userData, setUserData] = useState<UserData | null>(null);
  const [ownerData, setOwnerData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [isShortlisted, setIsShortlisted] = useState(false);
  const [hasActiveRequest, setHasActiveRequest] = useState(false);

  useFocusEffect(
    useCallback(() => {
      const fetchUserData = async () => {
        setLoading(true);
        try {
          const uid = firebaseAuth.currentUser?.uid;
          if (!uid) {
            throw new Error('User UID is undefined');
          }
          const userSnap = await getDoc(doc(firebaseDB, 'Users', uid));
          if (userSnap.exists()) {
            let data = userSnap.data() as UserData;
            data = {
              ...data,
              id: uid,
            };
            setUserData(data);
            if (data.role === 'tenant') {
              checkIfShortlisted(uid);
              checkIfRequested(uid);
            }
          } else {
            console.log('No such document!');
          }
        } catch (error) {
          console.error('Error fetching user data:', error);
        } finally {
          setLoading(false);
        }
      };

      const fetchOwnerData = async () => {
        setLoading(true);
        try {
          const ownerDocRef = doc(firebaseDB, 'Users', property.ownerId);
          const ownerSnap = await getDoc(ownerDocRef);
          if (ownerSnap.exists()) {
            const data = ownerSnap.data() as UserData;
            setOwnerData({ ...data, id: property.ownerId });
          }
        } catch (error) {
          console.error('Error fetching owner data:', error, property);
        } finally {
          setLoading(false);
        }
      };

      fetchUserData();
      fetchOwnerData();
    }, [])
  );

  const checkIfShortlisted = async (uid: string) => {
    try {
      const docRef = doc(firebaseDB, 'shortlist', `${uid}_${property.id}`);
      const snap = await getDoc(docRef);
      setIsShortlisted(snap.exists());
    } catch (error) {
      console.error('Error checking shortlist:', error);
    }
  };

  const checkIfRequested = async (uid: string) => {
    try {
      const docRef = doc(firebaseDB, 'rentalRequests', `${uid}_${property.id}`);
      const snap = await getDoc(docRef);
      setHasActiveRequest(snap.exists());
    } catch (error) {
      console.error('Error checking request:', error);
    }
  };

  const handleShortlist = async () => {
    try {
      const uid = firebaseAuth.currentUser?.uid;
      if (!uid) {
        throw new Error('User UID is undefined');
      }
      const docRef = doc(firebaseDB, 'shortlist', `${uid}_${property.id}`);
      await setDoc(docRef, {
        uid,
        propertyId: property.id,
        timestamp: serverTimestamp(),
      });
      setIsShortlisted(true);
      Alert.alert('Success', 'Property added to your shortlist.');
    } catch (error) {
      Alert.alert('Error', 'Failed to add property.');
    }
  };

  const renderPropertyDetail = (label: string, value: string) => (
    <View style={styles.detail_box}>
      <Text style={styles.heading}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );

  const renderTenantActions = () => (
    <View style={styles.actionsContainer}>
      <TouchableOpacity
        style={[
          styles.actionButton,
          styles.requestButton,
          hasActiveRequest && styles.buttonDisabled,
        ]}
        onPress={() =>
          navigation.navigate('RequestScreen', {
            property,
            userData,
            ownerData,
          })
        }
        disabled={hasActiveRequest}
      >
        <Icon
          name={hasActiveRequest ? 'check-circle' : 'send'}
          size={20}
          color="#fff"
          style={styles.buttonIcon}
        />
        <Text style={styles.buttonText}>
          {hasActiveRequest ? 'Request Sent' : 'Send Request'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.actionButton,
          isShortlisted ? styles.buttonDisabled : styles.buttonActive,
        ]}
        onPress={handleShortlist}
        disabled={isShortlisted}
      >
        <Icon
          name={isShortlisted ? 'check-circle' : 'favorite-border'}
          size={20}
          color="#fff"
          style={styles.buttonIcon}
        />
        <Text style={styles.buttonText}>
          {isShortlisted ? 'Shortlisted' : 'Add to Shortlist'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.viewShortlistButton}
        onPress={() => navigation.navigate('ShortlistScreen')}
      >
        <Text style={styles.viewShortlistText}>View My Shortlist</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {loading ? (
        <ActivityIndicator
          size="large"
          color="#1e90ff"
          style={{ marginTop: 20 }}
        />
      ) : (
        <>
          {property.imageUrl ? (
            <Image
              source={{ uri: property.imageUrl }}
              style={styles.propertyImage}
              resizeMode="cover"
            />
          ) : (
            <Text style={styles.noImage}>No image available</Text>
          )}

          {renderPropertyDetail('Title', property.title)}
          {renderPropertyDetail('Price', `$${property.price}`)}
          {renderPropertyDetail('Location', property.location)}
          {renderPropertyDetail(
            'Owner Email',
            ownerData?.email || 'Unavailable'
          )}
          {renderPropertyDetail('Description', property.description)}

          {userData?.role === 'tenant' && renderTenantActions()}
        </>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f9fafd',
    padding: 20,
    paddingBottom: 40,
    alignItems: 'center',
  },
  label: {
    fontSize: 26,
    fontWeight: '600',
    color: '#1e90ff',
    marginBottom: 16,
    alignSelf: 'flex-start',
  },
  propertyImage: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 20,
  },
  noImage: {
    fontSize: 16,
    color: '#888',
    marginBottom: 20,
    fontStyle: 'italic',
  },
  detail_box: {
    width: '100%',
    marginBottom: 14,
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 8,
    borderColor: '#e0e0e0',
    borderWidth: 1,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  heading: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
  },
  value: {
    fontSize: 16,
    color: '#2d3436',
    marginTop: 4,
  },
  button: {
    width: '100%',
    paddingVertical: 14,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 16,
    elevation: 2,
  },
  buttonActive: {
    backgroundColor: '#1e90ff',
  },
  buttonIcon: {
    marginRight: 6,
  },
  buttonDisabled: {
    backgroundColor: '#b2bec3',
  },
  requestButton: {
    backgroundColor: '#2e86de',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  viewShortlistButton: {
    marginTop: 12,
    alignSelf: 'center',
  },
  viewShortlistText: {
    color: '#1e90ff',
    fontSize: 15,
    textDecorationLine: 'underline',
    fontWeight: '500',
  },
  actionsContainer: {
    width: '100%',
    marginTop: 10,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginTop: 16,
    backgroundColor: '#1e90ff',
    elevation: 2,
  },
});

export default PropertyDetailScreen;
