import React, { useCallback, useEffect, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { LoadingState } from '../../../components/feedback/LoadingState';
import { getAuthSession } from '../../auth/store/authStore';
import { saveStoryProgress, fetchStory } from '../services/storyApi';
import type { Story } from '../types/story';
import { StoryAudioPlayer } from '../components/StoryAudioPlayer';

type StoryDetailScreenProps = {
  story: Story;
  onBack: () => void;
};

function formatDuration(seconds: number): string {
  return `${Math.max(1, Math.round(seconds / 60))} min read`;
}

export default function StoryDetailScreen({
  story: initialStory,
  onBack,
}: StoryDetailScreenProps) {
  const [story, setStory] = useState(initialStory);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    fetchStory(initialStory.id)
      .then((storyDetails) => {
        if (active) setStory(storyDetails);
      })
      .catch((error: unknown) => {
        if (active) {
          setLoadError(
            error instanceof Error ? error.message : 'Unable to load story.'
          );
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [initialStory.id]);

  const handleAudioCompleted = useCallback(async (positionSeconds: number) => {
    const session = await getAuthSession();
    if (!session) {
      throw new Error('Sign in again to save listening progress.');
    }

    await saveStoryProgress(session, story.id, positionSeconds);
  }, [story.id]);

  if (isLoading) {
    return (
      <LoadingState
        title="Opening story"
        message="Loading the story and its listening options..."
      />
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={21} color="#10251f" />
        </TouchableOpacity>
        <Text style={styles.topTitle}>Financial story</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <View style={styles.heroIcon}>
            <Ionicons name="book" size={36} color="#c8ef83" />
          </View>
          <Text style={styles.category}>{story.category.toUpperCase()}</Text>
          <Text style={styles.title}>{story.title}</Text>
          <Text style={styles.description}>{story.description}</Text>
          <View style={styles.duration}>
            <Ionicons name="time-outline" size={15} color="#d0e1d5" />
            <Text style={styles.durationText}>
              {formatDuration(story.durationSeconds)}
            </Text>
          </View>
        </View>

        {loadError && (
          <Card style={styles.errorCard}>
            <Text style={styles.errorText}>
              Could not load the full story: {loadError}
            </Text>
          </Card>
        )}

        {story.audioUrl ? (
          <StoryAudioPlayer
            audioUrl={story.audioUrl}
            title={story.title}
            onCompleted={handleAudioCompleted}
          />
        ) : (
          <Card style={styles.audioNotice}>
            <Ionicons name="headset-outline" size={22} color="#176b4b" />
            <View style={styles.audioNoticeText}>
              <Text style={styles.audioNoticeTitle}>Audio coming soon</Text>
              <Text style={styles.audioNoticeBody}>
                Read the story below. Audio will be available when a recording
                is added to this story.
              </Text>
            </View>
          </Card>
        )}

        <View style={styles.storyHeading}>
          <Text style={styles.storyLabel}>THE STORY</Text>
          <Text style={styles.storyTitle}>Read at your own pace</Text>
        </View>

        {(story.content || []).map((paragraph, index) => (
          <Text key={`${story.id}-${index}`} style={styles.paragraph}>
            {paragraph}
          </Text>
        ))}

        <Card style={styles.reflectionCard}>
          <View style={styles.reflectionHeading}>
            <Ionicons name="bulb-outline" size={19} color="#176b4b" />
            <Text style={styles.reflectionTitle}>Think about it</Text>
          </View>
          <Text style={styles.reflectionText}>
            What choice in this story would you make differently in your own
            financial life?
          </Text>
        </Card>

        <Button
          title="Back to stories"
          variant="secondary"
          onPress={onBack}
          style={styles.backToStories}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f8f2',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: '#e3e9e2',
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  topTitle: {
    color: '#10251f',
    fontSize: 16,
    fontWeight: '800',
  },
  content: {
    padding: 18,
    paddingBottom: 32,
  },
  hero: {
    backgroundColor: '#0d4935',
    borderRadius: 20,
    alignItems: 'center',
    padding: 22,
  },
  heroIcon: {
    width: 70,
    height: 70,
    borderRadius: 22,
    backgroundColor: '#176b4b',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  category: {
    color: '#c8ef83',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.9,
  },
  title: {
    color: '#ffffff',
    fontSize: 25,
    lineHeight: 31,
    textAlign: 'center',
    fontWeight: '900',
    marginTop: 8,
  },
  description: {
    color: '#d0e1d5',
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 9,
  },
  duration: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 15,
  },
  durationText: {
    color: '#d0e1d5',
    fontSize: 11,
  },
  audioNotice: {
    flexDirection: 'row',
    padding: 15,
    marginTop: 18,
    alignItems: 'flex-start',
  },
  audioNoticeText: {
    flex: 1,
    marginLeft: 11,
  },
  audioNoticeTitle: {
    color: '#10251f',
    fontSize: 13,
    fontWeight: '800',
  },
  audioNoticeBody: {
    color: '#64756e',
    fontSize: 11,
    lineHeight: 17,
    marginTop: 4,
  },
  storyHeading: {
    marginTop: 25,
    marginBottom: 7,
  },
  storyLabel: {
    color: '#176b4b',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
  storyTitle: {
    color: '#10251f',
    fontSize: 19,
    fontWeight: '900',
    marginTop: 5,
  },
  paragraph: {
    color: '#40534b',
    fontSize: 14,
    lineHeight: 23,
    marginTop: 13,
  },
  reflectionCard: {
    padding: 16,
    marginTop: 22,
    backgroundColor: '#edf5e7',
    borderColor: '#d8e8d1',
  },
  reflectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  reflectionTitle: {
    color: '#10251f',
    fontSize: 13,
    fontWeight: '800',
  },
  reflectionText: {
    color: '#40534b',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 8,
  },
  backToStories: {
    marginTop: 18,
  },
  errorCard: {
    padding: 14,
    marginTop: 15,
  },
  errorText: {
    color: '#a64435',
    fontSize: 12,
  },
});
