import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../../../components/ui/Card';
import type { Story } from '../types/story';

type StoryCardProps = {
  story: Story;
  onPress: () => void;
};

function formatDuration(seconds: number): string {
  const minutes = Math.max(1, Math.round(seconds / 60));
  return `${minutes} min`;
}

export function StoryCard({ story, onPress }: StoryCardProps) {
  return (
    <Card style={styles.card}>
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.82}
        style={styles.touchable}
      >
        <View style={styles.artwork}>
          <Ionicons name="wallet-outline" size={30} color="#c8ef83" />
          {story.audioUrl && (
            <View style={styles.playBadge}>
              <Ionicons name="play" size={14} color="#0d4935" />
            </View>
          )}
        </View>

        <View style={styles.body}>
          <View style={styles.metaRow}>
            <Text style={styles.category}>{story.category.toUpperCase()}</Text>
            <Text style={styles.duration}>
              {formatDuration(story.durationSeconds)}
            </Text>
          </View>
          <Text style={styles.title}>{story.title}</Text>
          <Text style={styles.description} numberOfLines={3}>
            {story.description}
          </Text>
          <View style={styles.footer}>
            <Ionicons
              name={story.audioUrl ? 'headset-outline' : 'book-outline'}
              size={16}
              color="#176b4b"
            />
            <Text style={styles.footerText}>
              {story.audioUrl ? 'Audio and text story' : 'Read the story'}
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
  },
  artwork: {
    width: 92,
    backgroundColor: '#0d4935',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playBadge: {
    width: 25,
    height: 25,
    borderRadius: 13,
    backgroundColor: '#c8ef83',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    right: 7,
    bottom: 8,
  },
  body: {
    flex: 1,
    padding: 14,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  category: {
    color: '#176b4b',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.6,
  },
  duration: {
    color: '#64756e',
    fontSize: 11,
  },
  title: {
    color: '#10251f',
    fontSize: 16,
    fontWeight: '800',
    marginTop: 7,
  },
  description: {
    color: '#64756e',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 12,
  },
  footerText: {
    flex: 1,
    color: '#176b4b',
    fontSize: 11,
    fontWeight: '700',
  },
});
