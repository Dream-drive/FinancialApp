import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type ProfileHeaderProps = {
  fullName: string;
  email: string;
};

export function ProfileHeader({
  fullName,
  email,
}: ProfileHeaderProps) {
  const initial = fullName.trim().charAt(0).toUpperCase() || 'U';

  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{initial}</Text>
      </View>
      <Text style={styles.name}>{fullName}</Text>
      <Text style={styles.email}>{email}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  avatar: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: '#176b4b',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#c8ef83',
    fontSize: 36,
    fontWeight: '900',
  },
  name: {
    color: '#10251f',
    fontSize: 21,
    fontWeight: '800',
    marginTop: 12,
  },
  email: {
    color: '#64756e',
    fontSize: 14,
    marginTop: 4,
  },
});
