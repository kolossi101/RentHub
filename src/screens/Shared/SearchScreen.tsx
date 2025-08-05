import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";
import { firebaseDB } from "../../config/FirebaseConfig";
import { collection, getDocs } from "firebase/firestore";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

const SearchScreen: React.FC<NativeStackScreenProps<any>> = ({
  navigation,
}) => {
  const [searchText, setSearchText] = useState("");
  const [allProperties, setAllProperties] = useState<any[]>([]);
  const [filteredProperties, setFilteredProperties] = useState<any[]>([]);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const propertyDocs = await getDocs(
          collection(firebaseDB, "properties")
        );
        const properties = propertyDocs.docs
          .map((doc) => {
            const data = doc.data() as any;
            return { id: doc.id, ...data };
          })
          .filter((p) => p.isActive);

        setAllProperties(properties);
        setFilteredProperties(properties);
      } catch (error) {
        console.error("Failed to fetch properties:", error);
      }
    };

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

  const renderProperty = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate("PropertyDetailScreen", { property: item })
      }
    >
      {item.imageUrl && (
        <Image
          source={{ uri: item.imageUrl }}
          style={styles.image}
          resizeMode="cover"
        />
      )}

      <Text style={styles.title}>{item.title}</Text>
      <Text>Price: ${item.price}</Text>
      <Text>Location: {item.location}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Search by title or location"
        value={searchText}
        onChangeText={handleSearch}
      />

      <FlatList
        data={filteredProperties}
        keyExtractor={(item) => item.id}
        renderItem={renderProperty}
        ListEmptyComponent={
          <Text style={styles.no_result}>No results found.</Text>
        }
      />
    </View>
  );
};

export default SearchScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
  },
  image: {
    width: "100%",
    height: 150,
    borderRadius: 6,
    marginBottom: 10,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 10,
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#cadcee9a",
    padding: 15,
    borderRadius: 6,
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  no_result: {
    textAlign: "center",
    marginTop: 40,
    color: "#888",
  },
});
