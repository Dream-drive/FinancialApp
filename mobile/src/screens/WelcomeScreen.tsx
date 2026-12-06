
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

type WelcomeScreenProps = {
  onGetStarted: () => void;
};

export default function WelcomeScreen({
  onGetStarted,
}: WelcomeScreenProps) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      {/* Illustration */}
      <View style={styles.illustrationContainer}>
        <View style={styles.circle}>
          <Text style={styles.moneyEmoji}>💰</Text>

          <View style={styles.storyBadge}>
            <Text style={styles.badgeIcon}>🎧</Text>
          </View>

          <View style={styles.learningBadge}>
            <Text style={styles.badgeIcon}>📚</Text>
          </View>

          <View style={styles.simulationBadge}>
            <Text style={styles.badgeIcon}>📊</Text>
          </View>
        </View>

        <Text style={styles.illustrationCaption}>
          Make learning about money interesting
        </Text>
      </View>

      {/* Welcome Content */}
      <View style={styles.content}>
        <Text style={styles.title}>
          Welcome to Financial Edutainment
        </Text>

        <Text style={styles.description}>
          Learn how to manage money, make smarter
          financial decisions and build better money
          habits through stories, interactive lessons
          and practical financial simulations.
        </Text>

        {/* Features */}
        <View style={styles.features}>
          <View style={styles.featureRow}>
            <Text style={styles.check}>✓</Text>
            <Text style={styles.featureText}>
              Learn through relatable financial stories
            </Text>
          </View>

          <View style={styles.featureRow}>
            <Text style={styles.check}>✓</Text>
            <Text style={styles.featureText}>
              Practise real-life financial decisions
            </Text>
          </View>

          <View style={styles.featureRow}>
            <Text style={styles.check}>✓</Text>
            <Text style={styles.featureText}>
              Test your knowledge and track your progress
            </Text>
          </View>
        </View>

        {/* Get Started Button */}
        <Pressable
          style={styles.button}
          onPress={onGetStarted}
        >
          <Text style={styles.buttonText}>
            Get Started
          </Text>
        </Pressable>

        <Text style={styles.footer}>
          EDUCATION • STORYTELLING • ENTERTAINMENT
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f8f2',
  },

  illustrationContainer: {
    flex: 1,
    backgroundColor: '#eef3e9',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomLeftRadius: 45,
    borderBottomRightRadius: 45,
  },

  circle: {
    width: 210,
    height: 210,
    borderRadius: 105,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    borderWidth: 1,
    borderColor: '#e3e9e2',
  },

  moneyEmoji: {
    fontSize: 100,
  },

  storyBadge: {
    position: 'absolute',
    right: -5,
    top: 15,
    width: 55,
    height: 55,
    borderRadius: 30,
    backgroundColor: '#176b4b',
    alignItems: 'center',
    justifyContent: 'center',
  },

  learningBadge: {
    position: 'absolute',
    left: -10,
    top: 45,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f1c66d',
    alignItems: 'center',
    justifyContent: 'center',
  },

  simulationBadge: {
    position: 'absolute',
    bottom: 5,
    right: 15,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#c8ef83',
    alignItems: 'center',
    justifyContent: 'center',
  },

  badgeIcon: {
    fontSize: 25,
  },

  illustrationCaption: {
    color: '#176b4b',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 25,
    textAlign: 'center',
  },

  content: {
    flex: 1.15,
    paddingHorizontal: 25,
    paddingTop: 28,
    paddingBottom: 15,
    alignItems: 'center',
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#10251f',
    textAlign: 'center',
  },

  description: {
    fontSize: 14,
    lineHeight: 23,
    color: '#64756e',
    textAlign: 'center',
    marginTop: 15,
  },

  features: {
    width: '100%',
    marginTop: 22,
    gap: 15,
  },

  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  check: {
    width: 23,
    height: 23,
    borderRadius: 12,
    backgroundColor: '#edf5e7',
    color: '#176b4b',
    textAlign: 'center',
    lineHeight: 23,
    fontWeight: 'bold',
    marginRight: 10,
  },

  featureText: {
    fontSize: 13,
    color: '#10251f',
    flex: 1,
  },

  button: {
    backgroundColor: '#176b4b',
    width: '100%',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 27,
  },

  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  footer: {
    fontSize: 10,
    color: '#176b4b',
    marginTop: 10,
    fontWeight: '600',
    letterSpacing: 0.7,
    textAlign: 'center',
    marginBottom: 19
  },
});
