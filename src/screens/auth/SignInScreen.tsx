import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { signInWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
} from 'react-native';
import { firebaseAuth } from '../../config/FirebaseConfig';
import styles from '../../styles/AppStyles';

const SignInScreen: React.FC<NativeStackScreenProps<any>> = ({
  navigation,
}) => {
  const [userObject, setUserObject] = useState({
    email: '',
    password: '',
    error: '',
  });

  async function onSignIn() {
    if (userObject.email === '' || userObject.password === '') {
      setUserObject({
        ...userObject,
        error: 'Email and Password is mandatory!',
      });
      return;
    }

    try {
      await signInWithEmailAndPassword(
        firebaseAuth,
        userObject.email,
        userObject.password
      ).then((result) => {
        Alert.alert('SignIn Successful!', `Welcome ${result.user.email}`);
      });
    } catch (err) {
      console.log(err);
      setUserObject({ ...userObject, error: `${err.message}` });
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
        onPress={() => {
          navigation.navigate('SignUpScreen');
        }}
      >
        <Text style={[styles.buttonText, { textDecorationLine: 'underline' }]}>
          Sign Up for your new account
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default SignInScreen;
