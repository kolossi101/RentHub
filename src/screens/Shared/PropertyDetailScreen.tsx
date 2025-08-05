import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
  Image,
} from "react-native";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { firebaseDB } from "../../config/FirebaseConfig";
import { getAuth } from "firebase/auth";

const PropertyDetailScreen = ({ route, navigation }: any) => {
  const { property } = route.params;

  const [ownerEmail, setOwnerEmail] = useState<string | null>(null);
  const [loadingEmail, setLoadingEmail] = useState(true);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [ownerID, setOwnerID] = useState<string | null>(null);
  const [isShortlisted, setIsShortlisted] = useState(false);

  // Fetch property owner email
  useEffect(() => {
    const fetchOwnerEmail = async () => {
      try {
        const userDocRef = doc(firebaseDB, "Users", property.ownerId);
        const userDocSnap = await getDoc(userDocRef);

        if (userDocSnap.exists()) {
          const userData = userDocSnap.data();
          setOwnerEmail(userData.email || "No email found");
        } else {
          setOwnerEmail("User not found");
        }
      } catch (error) {
        console.error("Error fetching owner email:", error);
        setOwnerEmail("Error loading email");
      } finally {
        setLoadingEmail(false);
      }
    };

    fetchOwnerEmail();
  }, [property.ownerId]);

  // Fetch current user's role & shortlist status
  useEffect(() => {
    const auth = getAuth();
    const user = auth.currentUser;

    if (!user) {
      Alert.alert(
        "Authentication Error",
        "Please log in to view property details"
      );
      return;
    }

    setOwnerID(user.uid);

    const fetchUserRoleAndCheckShortlist = async () => {
      try {
        const userDocRef = doc(firebaseDB, "Users", user.uid);
        const userDocSnap = await getDoc(userDocRef);

        if (userDocSnap.exists()) {
          const userData = userDocSnap.data();
          setUserRole(userData.role); // ⬅️ Get role from Firestore

          if (userData.role === "tenant") {
            checkIfShortlisted(user.uid);
          }
        } else {
          setUserRole(null);
        }
      } catch (error) {
        console.error("Error fetching user role:", error);
      }
    };

    fetchUserRoleAndCheckShortlist();
  }, []);

  const checkIfShortlisted = async (uid: string) => {
    try {
      const docRef = doc(
        firebaseDB,
        "shortlist",
        uid,
        "properties",
        property.id
      );
      const docSnap = await getDoc(docRef);
      setIsShortlisted(docSnap.exists());
    } catch (error) {
      console.error("Error checking shortlist status:", error);
    }
  };

  const handleShortlist = async () => {
    if (!ownerID) {
      Alert.alert(
        "Authentication Error",
        "Please log in to shortlist properties"
      );
      return;
    }

    try {
      const docRef = doc(
        firebaseDB,
        "shortlist",
        ownerID,
        "properties",
        property.id
      );
      await setDoc(docRef, {
        title: property.title,
        description: property.description,
        price: property.price,
        location: property.location,
        ownerId: property.ownerId,
        addedAt: new Date(),
      });
      setIsShortlisted(true);
      Alert.alert("Success", "Property added to your shortlist.");
    } catch (error) {
      Alert.alert("Error", "Failed to add property to shortlist.");
      console.error("Shortlist error:", error);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Property Details</Text>

      {property.imageUrl ? (
        <Image
          source={{ uri: property.imageUrl }}
          style={styles.propertyImage}
          resizeMode="cover"
        />
      ) : (
        <Text style={styles.noImage}>No image available</Text>
      )}
      {/* Property Fields */}
      <View style={styles.detail_box}>
        <Text style={styles.heading}>Title:</Text>
        <Text style={styles.value}>{property.title}</Text>
      </View>

      <View style={styles.detail_box}>
        <Text style={styles.heading}>Description:</Text>
        <Text style={styles.value}>{property.description}</Text>
      </View>

      <View style={styles.detail_box}>
        <Text style={styles.heading}>Price:</Text>
        <Text style={styles.value}>${property.price}</Text>
      </View>

      <View style={styles.detail_box}>
        <Text style={styles.heading}>Location:</Text>
        <Text style={styles.value}>{property.location}</Text>
      </View>

      <View style={styles.detail_box}>
        <Text style={styles.heading}>Owner Email:</Text>
        {loadingEmail ? (
          <Text style={styles.value}>Loading...</Text>
        ) : (
          <Text style={styles.value}>{ownerEmail}</Text>
        )}
      </View>

      {userRole === "tenant" && (
        <>
          <TouchableOpacity
            style={[
              styles.button,
              isShortlisted ? styles.buttonDisabled : styles.buttonActive,
            ]}
            onPress={handleShortlist}
            disabled={isShortlisted}
          >
            <Text style={styles.buttonText}>
              {isShortlisted ? "Shortlisted" : "Add to Shortlist"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.viewShortlistButton}
            onPress={() => navigation.navigate("ShortlistScreen")}
          >
            <Text style={styles.viewShortlistText}>View My Shortlist</Text>
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    padding: 20,
    alignItems: "center",
  },
  label: {
    fontSize: 28,
    color: "blue",
    marginBottom: 20,
  },
  propertyImage: {
    width: "100%",
    height: 220,
    borderRadius: 8,
    marginBottom: 20,
  },
  noImage: {
    fontSize: 16,
    color: "#888",
    marginBottom: 20,
  },

  detail_box: {
    width: "100%",
    marginBottom: 10,
    backgroundColor: "#cadcee9a",
    padding: 15,
    borderRadius: 6,
  },
  heading: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2f3542",
  },
  value: {
    fontSize: 16,
    color: "#57606f",
    marginTop: 4,
  },
  button: {
    marginTop: 20,
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 6,
  },
  buttonActive: {
    backgroundColor: "#1e90ff",
  },
  buttonDisabled: {
    backgroundColor: "#7f8c8d",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  viewShortlistButton: {
    marginTop: 15,
  },
  viewShortlistText: {
    color: "#1e90ff",
    fontSize: 16,
    textDecorationLine: "underline",
  },
});

export default PropertyDetailScreen;
