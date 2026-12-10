import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../../../components/ui/Card';
import type { QuizSummary } from '../types/quiz';

type QuizCardProps = {
  quiz: QuizSummary;
  onPress: () => void;
};

export function QuizCard({ quiz, onPress }: QuizCardProps) {
  return (
    <Card style={styles.card}>
      <TouchableOpacity
        accessibilityRole="button"
        accessibilityLabel={`Start ${quiz.title}`}
        onPress={onPress}
        activeOpacity={0.82}
        style={styles.touchable}
      >
        <View style={styles.icon}>
          <Ionicons name="help-circle" size={27} color="#c8ef83" />
        </View>
        <View style={styles.content}>
          <Text style={styles.title}>{quiz.title}</Text>
          <Text style={styles.description}>{quiz.description}</Text>
          <View style={styles.footer}>
            <Text style={styles.meta}>
              {quiz.questionCount} questions · Pass {quiz.passingScore}%
            </Text>
            <Ionicons name="arrow-forward" size={17} color="#176b4b" />
          </View>
        </View>
      </TouchableOpacity>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 14,
    overflow: 'hidden',
  },
  touchable: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  icon: {
    width: 70,
    backgroundColor: '#0d4935',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    padding: 15,
  },
  title: {
    color: '#10251f',
    fontSize: 15,
    fontWeight: '800',
  },
  description: {
    color: '#64756e',
    fontSize: 11,
    lineHeight: 17,
    marginTop: 5,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  meta: {
    flex: 1,
    color: '#176b4b',
    fontSize: 10,
    fontWeight: '700',
  },
});
