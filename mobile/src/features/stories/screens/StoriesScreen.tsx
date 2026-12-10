import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../../../components/ui/Button';
import { LoadingState } from '../../../components/feedback/LoadingState';
import { Toast } from '../../../components/feedback/Toast';
import { StoryCard } from '../components/StoryCard';
import StoryDetailScreen from './StoryDetailScreen';
import { fetchStories } from '../services/storyApi';
import type { Story } from '../types/story';

type StoriesScreenProps = {
  onBack: () => void;
};

export default function StoriesScreen({ onBack }: StoriesScreenProps) {
  const [stories, setStories] = useState<Story[]>([]);
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadStories = useCallback(async (refresh = false) => {
    if (refresh) setIsRefreshing(true);
    else setIsLoading(true);
    setError(null);

    try {
      setStories(await fetchStories());
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : 'Unable to load financial stories.'
      );
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    const loadInitialStories = async () => {
      try {
        const result = await fetchStories();
        if (active) setStories(result);
      } catch (loadError) {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : 'Unable to load financial stories.'
          );
        }
      } finally {
        if (active) setIsLoading(false);
      }
    };

    void loadInitialStories();
    return () => {
      active = false;
    };
  }, []);

  if (selectedStory) {
    return (
      <StoryDetailScreen
        story={selectedStory}
        onBack={() => setSelectedStory(null)}
      />
    );
  }

  if (isLoading) {
    return (
      <LoadingState
        title="Loading stories"
        message="Finding stories to help you think about money..."
      />
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={21} color="#10251f" />
        </TouchableOpacity>
        <View>
          <Text style={styles.brand}>FINSTORY</Text>
          <Text style={styles.topTitle}>Financial Stories</Text>
        </View>
        <TouchableOpacity
          onPress={() => loadStories(true)}
          style={styles.refreshButton}
          accessibilityLabel="Refresh stories"
        >
          {isRefreshing ? (
            <ActivityIndicator size="small" color="#176b4b" />
          ) : (
            <Ionicons name="refresh-outline" size={20} color="#176b4b" />
          )}
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.intro}>
          <Text style={styles.eyebrow}>LEARN THROUGH REAL-LIFE CHOICES</Text>
          <Text style={styles.heading}>Stories make money lessons stick.</Text>
          <Text style={styles.description}>
            Explore everyday financial situations, learn from the choices
            people make and reflect on what you might do.
          </Text>
        </View>

        {error && (
          <Toast
            title="Stories unavailable"
            message={error}
          />
        )}

        {error && (
          <Button
            title="Try again"
            onPress={() => loadStories()}
            style={styles.retryButton}
          />
        )}

        {!error && stories.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="book-outline" size={36} color="#64756e" />
            <Text style={styles.emptyTitle}>No stories yet</Text>
            <Text style={styles.emptyMessage}>
              New financial stories will appear here.
            </Text>
          </View>
        )}

        {stories.map((story) => (
          <StoryCard
            key={story.id}
            story={story}
            onPress={() => setSelectedStory(story)}
          />
        ))}

        <Text style={styles.footer}>
          FINSTORY • EDUCATION × ENTERTAINMENT × TECHNOLOGY
        </Text>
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
    marginRight: 8,
  },
  brand: {
    color: '#176b4b',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },
  topTitle: {
    color: '#10251f',
    fontSize: 16,
    fontWeight: '800',
    marginTop: 3,
  },
  refreshButton: {
    width: 38,
    height: 38,
    marginLeft: 'auto',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: 18,
    paddingBottom: 30,
  },
  intro: {
    backgroundColor: '#edf5e7',
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
  },
  eyebrow: {
    color: '#176b4b',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
  heading: {
    color: '#10251f',
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '900',
    marginTop: 7,
  },
  description: {
    color: '#64756e',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 7,
  },
  retryButton: {
    marginTop: 12,
    marginBottom: 15,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 45,
  },
  emptyTitle: {
    color: '#10251f',
    fontSize: 16,
    fontWeight: '800',
    marginTop: 13,
  },
  emptyMessage: {
    color: '#64756e',
    fontSize: 12,
    marginTop: 5,
  },
  footer: {
    color: '#176b4b',
    fontSize: 9,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 20,
  },
});
