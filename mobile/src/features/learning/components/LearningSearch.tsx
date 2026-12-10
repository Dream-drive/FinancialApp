import React from 'react';
import {
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type LearningSearchProps = {
  value: string;
  onChangeText: (value: string) => void;
  onClear: () => void;
};

export function LearningSearch({
  value,
  onChangeText,
  onClear,
}: LearningSearchProps) {
  return (
    <View style={styles.searchBox}>
      <Ionicons name="search-outline" size={20} color="#64756e" />
      <TextInput
        style={styles.input}
        placeholder="Search learning paths..."
        placeholderTextColor="#64756e"
        value={value}
        onChangeText={onChangeText}
      />
      {value.length > 0 && (
        <TouchableOpacity onPress={onClear}>
          <Ionicons name="close-circle" size={19} color="#64756e" />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  searchBox: {
    height: 52,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e3e9e2',
    backgroundColor: '#ffffff',
    marginHorizontal: 18,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    marginHorizontal: 9,
    color: '#10251f',
  },
});
