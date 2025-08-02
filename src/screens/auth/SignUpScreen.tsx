import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import React, { useState } from 'react';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { firebaseAuth, firebaseDB } from '../../config/FirebaseConfig';
import styles from '../../styles/AppStyles';

const SignUpScreen: React.FC<NativeStackScreenProps<any>> = ({
  navigation,
}) => {
  const userRole = ['landlord', 'tenant'];
  const [userObject, setUserObject] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    role: 'tenant',
    error: '',
  });

  async function onSignUp() {
    const { email, password, confirmPassword, role } = userObject;

    if (!email || !password || !confirmPassword) {
      setUserObject({
        ...userObject,
        error: '* Please fill out all mandatory fields.',
      });
      return;
    }

    if (password !== confirmPassword) {
      setUserObject({ ...userObject, error: '* Passwords do not match.' });
      return;
    }

    try {
      await createUserWithEmailAndPassword(firebaseAuth, email, password).then(
        async (result) => {
          Alert.alert(
            'User Created Successfully!',
            `Welcome ${result.user.email}`
          );
          await setDoc(doc(firebaseDB, 'Users', result.user.uid), {
            email,
            role,
          });
        }
      );
    } catch (err: any) {
      console.log(err);
      setUserObject({ ...userObject, error: err.message });
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.appTitle}>Welcome to RentHub</Text>
      <Text style={styles.subtitle}>Create a new account</Text>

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

      <View style={{ marginVertical: 10 }}>
        <Text style={{ fontWeight: 'bold', fontSize: 16 }}>Select Role:</Text>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-around',
            marginBottom: 16,
            marginTop: 8,
          }}
        >
          {userRole.map((role, index) => (
            <TouchableOpacity
              key={index}
              style={styles.radioItem}
              onPress={() => setUserObject({ ...userObject, role })}
            >
              <View style={styles.radioCircle}>
                {userObject.role === role && <View style={styles.radioDot} />}
              </View>
              <Text style={styles.radioLabel}>
                {role.charAt(0).toUpperCase() + role.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {!!userObject.error && (
        <Text style={styles.errorText}>{userObject.error}</Text>
      )}

      <TouchableOpacity style={styles.button} onPress={onSignUp}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.altAuthOption}
        onPress={() => navigation.navigate('SignInScreen')}
      >
        <Text style={[styles.buttonText, { textDecorationLine: 'underline' }]}>
          Already have an account? Sign in
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default SignUpScreen;
