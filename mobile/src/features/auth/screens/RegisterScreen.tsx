
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { API_ENDPOINTS } from '../../../config/api';
import { saveAuthSession } from '../store/authStore';
import type { RegisteredUser } from '../types/auth';
import { FormField } from '../components/FormField';
import { Button } from '../../../components/ui/Button';
import { AuthBrand } from '../components/AuthBrand';

type RegisterScreenProps = {
  onBack: () => void;
  onRegistered: (user: RegisteredUser) => void;
};

// Correct API address
const API_URL = API_ENDPOINTS.register;

export default function RegisterScreen({
  onBack,
  onRegistered,
}: RegisterScreenProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    // Check that all fields are filled
    if (
      !fullName.trim() ||
      !email.trim() ||
      !password ||
      !confirmPassword
    ) {
      Alert.alert(
        'Missing Information',
        'Please fill in all the fields.'
      );
      return;
    }

    // Check email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      Alert.alert(
        'Invalid Email',
        'Please enter a valid email address.'
      );
      return;
    }

    // Check password length
    if (password.length < 8 || password.length > 72) {
      Alert.alert(
        'Invalid Password',
        'Your password must be between 8 and 72 characters.'
      );
      return;
    }

    // Check that passwords match
    if (password !== confirmPassword) {
      Alert.alert(
        'Password Mismatch',
        'Your passwords do not match.'
      );
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          full_name: fullName.trim(),
          email: email.trim().toLowerCase(),
          password: password,
        }),
      });

      const result = await response.json();

      // Check whether registration was successful
      if (response.ok && result.success && result.data?.user && result.data?.token) {
        const registeredUser: RegisteredUser = {
          full_name:
            result.data.user.full_name || fullName.trim(),
          email:
            result.data.user.email || email.trim().toLowerCase(),
        };

        await saveAuthSession({
          token: result.data.token,
          user: result.data.user,
        });

        // Send the user's details to App.tsx.
        // App.tsx will open the dashboard.
        onRegistered(registeredUser);

      } else {
        Alert.alert(
          'Registration Failed',
          result.message || 'Unable to create your account.'
        );
      }

    } catch (error) {
      console.log('Registration error:', error);

      Alert.alert(
        'Connection Error',
        'Unable to connect to the server. Please check your network connection and try again.'
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={onBack}
        >
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <AuthBrand compact />
        <Text style={styles.heading}>Create Your Account</Text>

        <Text style={styles.subtitle}>
          Join us and start making better financial decisions.
        </Text>

        <View style={styles.form}>
          <FormField
            label="Full Name"
            placeholder="Enter your full name"
            value={fullName}
            onChangeText={setFullName}
            autoCapitalize="words"
          />
          <FormField
            label="Email Address"
            placeholder="Enter your email address"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />
          <FormField
            label="Password"
            placeholder="Create a password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          <FormField
            label="Confirm Password"
            placeholder="Enter your password again"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
          />
          <Button
            title="Create Account"
            onPress={handleRegister}
            loading={loading}
          />
        </View>

        <TouchableOpacity onPress={onBack}>
          <Text style={styles.loginText}>
            Already have an account?{' '}
            <Text style={styles.loginBold}>Log In</Text>
          </Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          Learn Money. Make Better Decisions.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f8f2',
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 35,
    paddingBottom: 30,
  },

  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 25,
  },

  backText: {
    color: '#176b4b',
    fontSize: 16,
    fontWeight: '600',
  },

  logo: {
    width: 65,
    height: 65,
    borderRadius: 20,
    backgroundColor: '#176b4b',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 22,
  },

  logoText: {
    color: '#ffffff',
    fontSize: 34,
    fontWeight: 'bold',
  },

  heading: {
    color: '#10251f',
    fontSize: 27,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },

  subtitle: {
    color: '#64756e',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 23,
    marginBottom: 30,
  },

  form: {
    width: '100%',
  },

  label: {
    color: '#10251f',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },

  input: {
    height: 54,
    borderWidth: 1,
    borderColor: '#e3e9e2',
    borderRadius: 12,
    backgroundColor: '#ffffff',
    paddingHorizontal: 15,
    fontSize: 15,
    color: '#10251f',
    marginBottom: 20,
  },

  registerButton: {
    height: 55,
    backgroundColor: '#176b4b',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },

  disabledButton: {
    opacity: 0.7,
  },

  registerButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  loginText: {
    textAlign: 'center',
    color: '#64756e',
    fontSize: 14,
    marginTop: 25,
  },

  loginBold: {
    color: '#176b4b',
    fontWeight: 'bold',
  },

  footer: {
    textAlign: 'center',
    color: '#64756e',
    fontSize: 12,
    marginTop: 35,
  },
});
