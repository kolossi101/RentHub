import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Image,
} from 'react-native';
import { firebaseDB } from '../../config/FirebaseConfig';
import {
  collection,
  getDocs,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type Property = {
  id: string;
  title: string;
  ownerId: string;
  location: string;
  price: number;
  isActive: boolean;
  images: string[];
  description?: string;
  createdAt: Timestamp;
};

const SearchScreen: React.FC<NativeStackScreenProps<any>> = ({
  navigation,
}) => {
  const [searchText, setSearchText] = useState<string>('');
  const [allProperties, setAllProperties] = useState<any[]>([]);
  const [filteredProperties, setFilteredProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const propertyDocs = await getDocs(collection(firebaseDB, 'properties'));
      const properties = propertyDocs.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setAllProperties(properties);
      setFilteredProperties(properties);
    } catch (error) {
      console.error('Failed to fetch properties:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const handleSearch = (text: string) => {
    setSearchText(text);
    const filtered = allProperties.filter(
      (p) =>
        p.title?.toLowerCase().includes(text.toLowerCase()) ||
        p.location?.toLowerCase().includes(text.toLowerCase())
    );
    setFilteredProperties(filtered);
  };

  const PropertyItem = ({
    item,
    onPress,
  }: {
    item: Property;
    onPress: () => void;
  }) => {
    const createdAt = item.createdAt.toDate().toLocaleDateString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    return (
      <TouchableOpacity style={styles.card} onPress={onPress}>
        {item.images ? (
          <Image source={{ uri: item.images[0] }} style={styles.image} />
        ) : (
          <View style={[styles.image, styles.placeholder]}>
            <Text style={styles.placeholderText}>No Image</Text>
          </View>
        )}
        <View style={styles.cardContent}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.price}>Price ${item.price}</Text>
          <Text style={styles.location}>Located in {item.location}</Text>
          <Text style={styles.date}>Created {createdAt}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0B1D51" />
        </View>
      ) : (
        <>
          <Text style={styles.heading}>Search Properties</Text>
          <TextInput
            style={styles.input}
            placeholder="Search by title or location"
            value={searchText}
            onChangeText={handleSearch}
          />
          <FlatList
            data={filteredProperties}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <PropertyItem
                item={item}
                onPress={() =>
                  navigation.navigate('PropertyDetail', {
                    property: item,
                  })
                }
              />
            )}
            ListEmptyComponent={
              <Text style={styles.no_result}>No results found.</Text>
            }
          />
        </>
      )}
    </View>
  );
};

export default SearchScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#cadcee9a',
    padding: 15,
    borderRadius: 6,
    marginBottom: 10,
  },
  cardContent: { padding: 12, flex: 1, justifyContent: 'center' },
  image: {
    width: '100%',
    height: 150,
    borderRadius: 6,
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  price: {
    fontSize: 14,
  },
  location: {
    fontSize: 14,
    marginBottom: 4,
  },
  date: {
    fontSize: 11,
    color: '#5c7080',
    marginBottom: 2,
    fontFamily: 'Nunito_400Regular',
  },
  no_result: {
    textAlign: 'center',
    marginTop: 40,
    color: '#888',
  },
  placeholder: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e0e0e0',
  },
  placeholderText: { color: '#757575', fontSize: 12, textAlign: 'center' },
});
