import React, { useEffect, useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getAuthSession } from '../../auth/store/authStore';
import { fetchProfile, updateProfile } from '../services/profileApi';
import type { UserProfile } from '../types/profile';
import { ProfileHeader } from '../components/ProfileHeader';
import { FormField } from '../../auth/components/FormField';
import { Button } from '../../../components/ui/Button';
import { LoadingState } from '../../../components/feedback/LoadingState';

type ProfileScreenProps = {
  onBack: () => void;
  onLogout: () => void;
};

export default function ProfileScreen({
  onBack,
  onLogout,
}: ProfileScreenProps) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getAuthSession()
      .then((session) => {
        if (!session) throw new Error('Authentication required.');
        return fetchProfile(session);
      })
      .then((profileData) => {
        setProfile(profileData);
        setFullName(profileData.full_name);
      })
      .catch((error) => {
        Alert.alert(
          'Unable to load profile',
          error instanceof Error ? error.message : 'Please try again.'
        );
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    if (fullName.trim() === '') {
      Alert.alert('Missing Information', 'Enter your full name.');
      return;
    }

    setSaving(true);

    try {
      const session = await getAuthSession();
      if (!session) throw new Error('Authentication required.');

      const updated = await updateProfile(session, fullName.trim());
      setProfile(updated);
      setFullName(updated.full_name);
      Alert.alert('Profile updated', 'Your changes have been saved.');
    } catch (error) {
      Alert.alert(
        'Unable to update profile',
        error instanceof Error ? error.message : 'Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <LoadingState
        title="Loading profile"
        message="Getting your account details..."
      />
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Your Profile</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {profile && (
          <ProfileHeader
            fullName={profile.full_name}
            email={profile.email}
          />
        )}

        <View style={styles.form}>
          <FormField
            label="Full Name"
            placeholder="Enter your full name"
            value={fullName}
            onChangeText={setFullName}
            autoCapitalize="words"
          />
          <Text style={styles.emailLabel}>Email Address</Text>
          <Text style={styles.emailValue}>{profile?.email || ''}</Text>

          <Button
            title="Save Changes"
            onPress={handleSave}
            loading={saving}
          />

          <Button
            title="Log Out"
            onPress={onLogout}
            variant="secondary"
            style={styles.logoutButton}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f8f2',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e3e9e2',
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  backButton: {
    paddingRight: 12,
  },
  backText: {
    color: '#176b4b',
    fontSize: 15,
    fontWeight: '700',
  },
  headerTitle: {
    color: '#10251f',
    fontSize: 17,
    fontWeight: '800',
  },
  content: {
    padding: 22,
  },
  form: {
    marginTop: 28,
  },
  emailLabel: {
    color: '#10251f',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  emailValue: {
    color: '#64756e',
    fontSize: 15,
    marginBottom: 24,
  },
  logoutButton: {
    marginTop: 12,
  },
});
