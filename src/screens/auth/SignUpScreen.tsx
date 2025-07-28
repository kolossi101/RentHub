import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { firebaseAuth } from '../../config/FirebaseConfig';
import styles from '../../styles/AppStyles';

const SignUpScreen: React.FC<NativeStackScreenProps<any>> = ({
  navigation,
}) => {
  const [userObject, setUserObject] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    error: '',
  });

  async function onSignUp() {
    if (userObject.email === '' || userObject.password === '') {
      setUserObject({
        ...userObject,
        error: '* Please fill out all mandatory fields',
      });
      return;
    }

    if (userObject.password !== userObject.confirmPassword) {
      setUserObject({
        ...userObject,
        error: '* Passwords not matching',
      });
      return;
    }

    try {
      await createUserWithEmailAndPassword(
        firebaseAuth,
        userObject.email,
        userObject.password
      ).then((result) => {
        Alert.alert(
          'User Created Successfully!',
          `Welcome ${result.user.email}`
        );
      });
    } catch (err) {
      console.log(err);
      setUserObject({ ...userObject, error: `${err.message}` });
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.appTitle}>Welcome to RentHub</Text>
      <Text style={styles.subtitle}>Sign up for your new account</Text>

      <TextInput
        style={styles.inputStyle}
        value={userObject.email}
        onChangeText={(text) => setUserObject({ ...userObject, email: text })}
        placeholder="Your email"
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
        placeholder="Password"
        placeholderTextColor="#8395a7"
        secureTextEntry={true}
        keyboardType="default"
        maxLength={12}
        autoCorrect={false}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.inputStyle}
        value={userObject.confirmPassword}
        onChangeText={(text) =>
          setUserObject({ ...userObject, confirmPassword: text })
        }
        placeholder="Confirm Password"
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

      <TouchableOpacity style={styles.button} onPress={onSignUp}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.altAuthOption}
        onPress={() => {
          navigation.navigate('SignInScreen');
        }}
      >
        <Text style={[styles.buttonText, { textDecorationLine: 'underline' }]}>
          Sign in to your existing account
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default SignUpScreen;
