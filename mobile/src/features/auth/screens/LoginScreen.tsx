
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
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { API_BASE_URL } from '../../../config/api';
import { saveAuthSession } from '../services/authSession';

type LoggedInUser = {
  id: number;
  full_name: string;
  email: string;
};

type LoginScreenProps = {
  onBack: () => void;
  onLoggedIn: (user: LoggedInUser) => void;
};

const API_URL = `${API_BASE_URL}/index.php/api/auth/login`;

export default function LoginScreen({
  onBack,
  onLoggedIn,
}: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // Custom error message
  const [errorMessage, setErrorMessage] = useState('');

  const handleLogin = async () => {
    setErrorMessage('');

    if (!email.trim() || !password) {
      setErrorMessage('Please enter your email address and password.');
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
          email: email.trim().toLowerCase(),
          password: password,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success && result.data?.user && result.data?.token) {
        const loggedInUser: LoggedInUser = {
          id: result.data.user.id,
          full_name: result.data.user.full_name,
          email: result.data.user.email,
        };

        await saveAuthSession({
          token: result.data.token,
          user: result.data.user,
        });

        onLoggedIn(loggedInUser);
      } else {
        setErrorMessage(
          result.message || 'Incorrect email or password. Please try again.'
        );
      }

    } catch (error) {
      console.log('Login error:', error);

      setErrorMessage(
        'Unable to connect to the server. Please check your internet connection and try again.'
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

        <View style={styles.logo}>
          <Text style={styles.logoText}>F</Text>
        </View>

        <Text style={styles.heading}>Welcome Back</Text>

        <Text style={styles.subtitle}>
          Log in to continue your financial learning journey.
        </Text>

        <View style={styles.form}>
          <Text style={styles.label}>Email Address</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your email address"
            placeholderTextColor="#64756e"
            value={email}
            onChangeText={(value) => {
              setEmail(value);
              setErrorMessage('');
            }}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Text style={styles.label}>Password</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your password"
            placeholderTextColor="#64756e"
            value={password}
            onChangeText={(value) => {
              setPassword(value);
              setErrorMessage('');
            }}
            secureTextEntry
          />

          {/* Custom Error Message */}
          {errorMessage !== '' && (
            <View style={styles.errorBox}>
              <View style={styles.errorIcon}>
                <Ionicons
                  name="alert-circle"
                  size={25}
                  color="#d65b48"
                />
              </View>

              <View style={styles.errorContent}>
                <Text style={styles.errorTitle}>
                  Login unsuccessful
                </Text>

                <Text style={styles.errorText}>
                  {errorMessage}
                </Text>
              </View>

              <TouchableOpacity
                onPress={() => setErrorMessage('')}
                style={styles.closeButton}
              >
                <Ionicons
                  name="close"
                  size={20}
                  color="#64756e"
                />
              </TouchableOpacity>
            </View>
          )}

          <TouchableOpacity
            style={[
              styles.loginButton,
              loading && styles.disabledButton,
            ]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={styles.loginButtonText}>
                Log In
              </Text>
            )}
          </TouchableOpacity>
        </View>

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
    marginBottom: 35,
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
    marginBottom: 22,
  },

  errorBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#fff5f2',
    borderWidth: 1,
    borderColor: '#f3d5ce',
    borderRadius: 14,
    padding: 14,
    marginBottom: 20,
  },

  errorIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#ffe7e1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },

  errorContent: {
    flex: 1,
  },

  errorTitle: {
    color: '#a64435',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 5,
  },

  errorText: {
    color: '#80554e',
    fontSize: 13,
    lineHeight: 19,
  },

  closeButton: {
    padding: 3,
    marginLeft: 5,
  },

  loginButton: {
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

  loginButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  footer: {
    textAlign: 'center',
    color: '#64756e',
    fontSize: 12,
    marginTop: 40,
  },
});
