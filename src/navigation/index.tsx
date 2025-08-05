import { doc, getDoc } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { firebaseDB } from "../config/FirebaseConfig";
import { userAuthentication } from "../config/userAuthentication";
import HomeStack from "./HomeStack";
import LandlordStack from "./LandlordStack";
import TenantStack from "./TenantStack";
import WelcomeStack from "./WelcomeStack";
import { ActivityIndicator, View } from "react-native";

const LoadingScreen = () => (
  <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
    <ActivityIndicator size="large" color="#10ac84" />
  </View>
);

const RootNavigation = () => {
  const { user } = userAuthentication();
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRole = async () => {
      if (user) {
        try {
          const userDoc = await getDoc(doc(firebaseDB, "Users", user.uid));
          if (userDoc.exists()) {
            setRole(userDoc.data().role);
          } else {
            console.warn("User document not found.");
            setRole(null);
          }
        } catch (err) {
          console.error("Error fetching role:", err);
          setRole(null);
        }
      }
      setLoading(false);
    };

    fetchRole();
  }, [user]);

  if (!user) return <WelcomeStack />;
  if (loading) return null;
  console.log(`Role: ${role}`);
  if (role === "landlord")
   return <LandlordStack />;
  if (role === "tenant") return <TenantStack />;
  return <LoadingScreen />;

};

export default RootNavigation;
