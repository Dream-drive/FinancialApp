
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.logoContainer}>
        <Text style={styles.logo}>₵</Text>
      </View>

      <Text style={styles.appName}>
        Financial{'\n'}Edutainment
      </Text>

      <Text style={styles.tagline}>
        Learn Money. Make Better Decisions.
      </Text>

      <ActivityIndicator
        size="small"
        color="#20C997"
        style={styles.loader}
      />

      <Text style={styles.footer}>
        EDUCATION • STORYTELLING • ENTERTAINMENT
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B172A',
    alignItems: 'center',
    justifyContent: 'center',
  },

  logoContainer: {
    width: 105,
    height: 105,
    backgroundColor: '#20C997',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
    elevation: 8,
  },

  logo: {
    fontSize: 65,
    fontWeight: 'bold',
    color: '#0B172A',
  },

  appName: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 42,
  },

  tagline: {
    fontSize: 14,
    color: '#B8C7D9',
    marginTop: 12,
    textAlign: 'center',
  },

  loader: {
    marginTop: 55,
  },

  footer: {
    position: 'absolute',
    bottom: 45,
    color: '#20C997',
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1,
  },
});
