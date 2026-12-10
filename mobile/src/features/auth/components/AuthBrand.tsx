import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type AuthBrandProps = {
  compact?: boolean;
};

export function AuthBrand({ compact = false }: AuthBrandProps) {
  return (
    <View style={compact ? styles.compactContainer : styles.container}>
      <View
        style={[
          styles.logo,
          compact && styles.compactLogo,
        ]}
      >
        <Text
          style={[
            styles.logoText,
            compact && styles.compactLogoText,
          ]}
        >
          {compact ? 'F' : '₵'}
        </Text>
      </View>
      <Text style={styles.appName}>
        Financial Edutainment
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  compactContainer: {
    alignItems: 'center',
  },
  logo: {
    width: 85,
    height: 85,
    borderRadius: 25,
    backgroundColor: '#176b4b',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  compactLogo: {
    width: 65,
    height: 65,
    borderRadius: 20,
    marginBottom: 22,
  },
  logoText: {
    fontSize: 55,
    fontWeight: 'bold',
    color: '#c8ef83',
  },
  compactLogoText: {
    fontSize: 34,
    color: '#ffffff',
  },
  appName: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#10251f',
  },
});
