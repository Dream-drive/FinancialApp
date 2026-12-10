
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

type AuthScreenProps = {
  onSignUp: () => void;
  onLogin: () => void;
};

export default function AuthScreen({
  onSignUp,
  onLogin,
}: AuthScreenProps) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      {/* Main Content */}
      <View style={styles.content}>

        {/* App Branding */}
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>₵</Text>
        </View>

        <Text style={styles.appName}>
          Financial Edutainment
        </Text>

        {/* Welcome Message */}
        <View style={styles.headingContainer}>
          <Text style={styles.title}>
           Get Started with Your Financial Journey
          </Text>

          <Text style={styles.description}>
          Create an account or log in to explore financial stories, 
          interactive lessons and practical simulations.
          </Text>
        </View>

        {/* Sign Up */}
        <View style={styles.actionContainer}>
          <Pressable
            style={styles.primaryButton}
            onPress={onSignUp}
          >
            <Text style={styles.primaryButtonText}>
              Create an Account
            </Text>
          </Pressable>

          {/* Login */}
          <Pressable
            style={styles.secondaryButton}
            onPress={onLogin}
          >
            <Text style={styles.secondaryButtonText}>
              Log In
            </Text>
          </Pressable>
        </View>

        {/* Supporting Text */}
        <View style={styles.bottomContainer}>
          <Text style={styles.bottomText}>
            Learn. Practise. Make Better Decisions.
          </Text>

          <Text style={styles.termsText}>
            By continuing, you agree to our Terms of
            Service and Privacy Policy.
          </Text>
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f8f2',
  },

  content: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 65,
    paddingBottom: 25,
    alignItems: 'center',
  },

  logoContainer: {
    width: 85,
    height: 85,
    borderRadius: 25,
    backgroundColor: '#176b4b',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },

  logo: {
    fontSize: 55,
    fontWeight: 'bold',
    color: '#c8ef83',
  },

  appName: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#10251f',
  },

  headingContainer: {
    marginTop: 75,
    alignItems: 'center',
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#10251f',
    textAlign: 'center',
  },

  description: {
    fontSize: 15,
    lineHeight: 24,
    color: '#64756e',
    textAlign: 'center',
    marginTop: 15,
  },

  actionContainer: {
    width: '100%',
    marginTop: 55,
    gap: 15,
  },

  primaryButton: {
    backgroundColor: '#176b4b',
    paddingVertical: 17,
    borderRadius: 13,
    alignItems: 'center',
  },

  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  secondaryButton: {
    backgroundColor: '#ffffff',
    paddingVertical: 17,
    borderRadius: 13,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#176b4b',
  },

  secondaryButtonText: {
    color: '#176b4b',
    fontSize: 16,
    fontWeight: 'bold',
  },

  bottomContainer: {
    marginTop: 'auto',
    alignItems: 'center',
  },

  bottomText: {
    fontSize: 13,
    color: '#176b4b',
    fontWeight: '600',
    textAlign: 'center',
  },

  termsText: {
    fontSize: 11,
    lineHeight: 18,
    color: '#64756e',
    textAlign: 'center',
    marginTop: 15,
  },
});
