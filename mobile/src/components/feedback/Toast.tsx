import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type ToastProps = {
  title: string;
  message: string;
  tone?: 'error' | 'success';
  onDismiss?: () => void;
};

export function Toast({
  title,
  message,
  tone = 'error',
  onDismiss,
}: ToastProps) {
  const isError = tone === 'error';

  return (
    <View
      style={[
        styles.container,
        isError ? styles.error : styles.success,
      ]}
    >
      <View
        style={[
          styles.icon,
          isError ? styles.errorIcon : styles.successIcon,
        ]}
      >
        <Ionicons
          name={isError ? 'alert-circle' : 'checkmark-circle'}
          size={25}
          color={isError ? '#d65b48' : '#176b4b'}
        />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.message}>{message}</Text>
      </View>

      {onDismiss && (
        <TouchableOpacity
          onPress={onDismiss}
          style={styles.dismiss}
        >
          <Ionicons name="close" size={20} color="#64756e" />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
  },
  error: {
    backgroundColor: '#fff5f2',
    borderColor: '#f3d5ce',
  },
  success: {
    backgroundColor: '#edf7ef',
    borderColor: '#cde7d3',
  },
  icon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },
  errorIcon: {
    backgroundColor: '#ffe7e1',
  },
  successIcon: {
    backgroundColor: '#dcefe1',
  },
  content: {
    flex: 1,
  },
  title: {
    color: '#10251f',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 5,
  },
  message: {
    color: '#64756e',
    fontSize: 13,
    lineHeight: 19,
  },
  dismiss: {
    padding: 3,
    marginLeft: 5,
  },
});
