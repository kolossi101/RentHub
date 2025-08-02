import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import React, { useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";
import { firebaseAuth, firebaseDB } from "../../config/FirebaseConfig";
import styles from "../../styles/AppStyles";

const SignInScreen: React.FC<NativeStackScreenProps<any>> = ({
  navigation,
}) => {
  const [userObject, setUserObject] = useState({
    email: "",
    password: "",
    error: "",
  });

  async function onSignIn() {
    const { email, password } = userObject;

    if (!email || !password) {
      setUserObject({
        ...userObject,
        error: "Email and Password are required!",
      });
      return;
    }

    try {
        await signInWithEmailAndPassword(
        firebaseAuth,
        email,
        password
      ).then((result) => {
        Alert.alert('SignIn Successful!', `Welcome ${result.user.email}`);
      });
    } catch (err: any) {
      console.log(err);
      setUserObject({ ...userObject, error: err.message });
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.appTitle}>Welcome to RentHub</Text>
      <Text style={styles.subtitle}>Sign in to your account</Text>

      <TextInput
        style={styles.inputStyle}
        value={userObject.email}
        onChangeText={(text) => setUserObject({ ...userObject, email: text })}
        placeholder="Enter email (e.g: name@gmail.com)"
        placeholderTextColor="#8395a7"
        keyboardType="email-address"
        autoCorrect={false}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.inputStyle}
        value={userObject.password}
        onChangeText={(text) =>
          setUserObject({ ...userObject, password: text })
        }
        placeholder="Enter password"
        placeholderTextColor="#8395a7"
        secureTextEntry={true}
        keyboardType="default"
        maxLength={12}
        autoCorrect={false}
        autoCapitalize="none"
      />

      {!!userObject.error && (
        <Text style={styles.errorText}>{userObject.error}</Text>
      )}

      <TouchableOpacity style={styles.button} onPress={onSignIn}>
        <Text style={styles.buttonText}>Sign In</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.altAuthOption}
        onPress={() => navigation.navigate("SignUpScreen")}
      >
        <Text style={[styles.buttonText, { textDecorationLine: "underline" }]}>
          Don't have an account? Sign up
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default SignInScreen;
