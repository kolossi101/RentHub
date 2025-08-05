import React, { useState } from "react";
import {
  View,
  TextInput,
  StyleSheet,
  FlatList,
  Text,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Icon from "react-native-vector-icons/MaterialIcons";
import MyPropertiesScreen from "./MyPropertiesScren";
import ViewRequestsScreen from "./ViewRequestsScreen";
import { firebaseDB } from "../../config/FirebaseConfig";
import { collection, getDocs, query, where } from "firebase/firestore";

const Tab = createBottomTabNavigator();

const HomeScreen = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);

  const handleSearch = async (text: string) => {
    setSearchQuery(text);
    if (text.length === 0) {
      setSearchResults([]);
      return;
    }

    try {
      const q = query(
        collection(firebaseDB, "properties"),
        where("title", ">=", text),
        where("title", "<=", text + "\uf8ff")
      );
      const snapshot = await getDocs(q);
      const results = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setSearchResults(results);
    } catch (err) {
      console.error("Search error:", err);
    }
  };

  const renderSearchResult = ({ item }: { item: any }) => (
    <View style={styles.resultCard}>
      <Text style={styles.resultTitle}>{item.title}</Text>
      <Text>{item.location}</Text>
      <Text>${item.price}</Text>
    </View>
  );

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <View style={styles.searchBarContainer}>
          <Icon name="search" size={24} color="#10ac84" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search all properties..."
            value={searchQuery}
            onChangeText={handleSearch}
          />
        </View>

        {searchQuery.length > 0 ? (
          <FlatList
            data={searchResults}
            keyExtractor={(item) => item.id}
            renderItem={renderSearchResult}
            contentContainerStyle={styles.resultsContainer}
          />
        ) : (
          <Tab.Navigator screenOptions={{ headerShown: false }}>
            <Tab.Screen
              name="MyPropertiesTab"
              component={MyPropertiesScreen}
              options={{
                title: "My Properties",
                tabBarIcon: ({ color, size }) => (
                  <Icon name="home" size={size} color={color} />
                ),
              }}
            />
            <Tab.Screen
              name="RequestsTab"
              component={ViewRequestsScreen}
              options={{
                title: "Requests",
                tabBarIcon: ({ color, size }) => (
                  <Icon name="inbox" size={size} color={color} />
                ),
              }}
            />
          </Tab.Navigator>
        )}
      </View>
    </TouchableWithoutFeedback>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchBarContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 6,
    marginRight: 8,
  },
  resultsContainer: {
    padding: 16,
  },
  resultCard: {
    padding: 14,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginBottom: 10,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
});
