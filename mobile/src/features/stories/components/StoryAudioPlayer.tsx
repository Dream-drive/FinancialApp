import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  useAudioPlayer,
  useAudioPlayerStatus,
} from 'expo-audio';
import { Card } from '../../../components/ui/Card';
import { Toast } from '../../../components/feedback/Toast';

type StoryAudioPlayerProps = {
  audioUrl: string;
  title: string;
  onCompleted: (positionSeconds: number) => Promise<void>;
};

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${remainder}`;
}

export function StoryAudioPlayer({
  audioUrl,
  title,
  onCompleted,
}: StoryAudioPlayerProps) {
  const player = useAudioPlayer(audioUrl, { updateInterval: 500 });
  const status = useAudioPlayerStatus(player);
  const reportedCompletion = useRef(false);
  const [completionError, setCompletionError] = useState<string | null>(null);
  const [playbackRate, setPlaybackRate] = useState(1);

  const duration = status.duration || 0;
  const currentTime = status.currentTime || 0;
  const progress = duration > 0
    ? Math.min(100, (currentTime / duration) * 100)
    : 0;

  useEffect(() => {
    if (status.didJustFinish && !reportedCompletion.current) {
      reportedCompletion.current = true;
      onCompleted(currentTime).catch((error: unknown) => {
        setCompletionError(
          error instanceof Error
            ? error.message
            : 'Could not save your listening progress.'
        );
      });
    }
  }, [currentTime, onCompleted, status.didJustFinish]);

  return (
    <Card style={styles.card}>
      <View style={styles.heading}>
        <View style={styles.icon}>
          <Ionicons name="headset" size={19} color="#c8ef83" />
        </View>
        <View style={styles.headingText}>
          <Text style={styles.eyebrow}>AUDIO STORY</Text>
          <Text style={styles.title} numberOfLines={1}>{title}</Text>
        </View>
      </View>

      <View style={styles.timeRow}>
        <Text style={styles.time}>{formatTime(currentTime)}</Text>
        <Text style={styles.time}>{formatTime(duration)}</Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${progress}%` }]} />
      </View>

      <View style={styles.controls}>
        <TouchableOpacity
          accessibilityLabel="Rewind 15 seconds"
          onPress={() => player.seekTo(Math.max(0, currentTime - 15))}
          style={styles.skipButton}
          disabled={!status.isLoaded}
        >
          <Ionicons name="play-back" size={19} color="#d0e1d5" />
          <Text style={styles.skipText}>15</Text>
        </TouchableOpacity>

        <TouchableOpacity
          accessibilityLabel={status.playing ? 'Pause story' : 'Play story'}
          onPress={() => (status.playing ? player.pause() : player.play())}
          style={styles.playButton}
          disabled={!status.isLoaded}
        >
          <Ionicons
            name={status.playing ? 'pause' : 'play'}
            size={24}
            color="#0d4935"
          />
        </TouchableOpacity>

        <TouchableOpacity
          accessibilityLabel="Forward 15 seconds"
          onPress={() =>
            player.seekTo(
              duration > 0
                ? Math.min(duration, currentTime + 15)
                : currentTime + 15
            )
          }
          style={styles.skipButton}
          disabled={!status.isLoaded}
        >
          <Ionicons name="play-forward" size={19} color="#d0e1d5" />
          <Text style={styles.skipText}>15</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.speedRow}>
        <Text style={styles.speedLabel}>Playback speed</Text>
        {[0.75, 1, 1.25, 1.5].map((speed) => (
          <TouchableOpacity
            key={speed}
            onPress={() => {
              player.playbackRate = speed;
              setPlaybackRate(speed);
            }}
            style={[
              styles.speedChip,
              playbackRate === speed && styles.speedChipSelected,
            ]}
            disabled={!status.isLoaded}
          >
            <Text style={styles.speedText}>{speed}×</Text>
          </TouchableOpacity>
        ))}
      </View>

      {!status.isLoaded && !status.error && (
        <View style={styles.loading}>
          <ActivityIndicator size="small" color="#c8ef83" />
          <Text style={styles.loadingText}>Preparing audio...</Text>
        </View>
      )}

      {status.error && (
        <Toast
          title="Audio unavailable"
          message="The recording could not be loaded. Check the audio URL and your connection, then try again later."
          tone="error"
        />
      )}

      {completionError && (
        <Toast
          title="Progress not saved"
          message={completionError}
          tone="error"
          onDismiss={() => setCompletionError(null)}
        />
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#0d4935',
    borderColor: '#0d4935',
    padding: 17,
    marginTop: 20,
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: '#176b4b',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },
  headingText: {
    flex: 1,
  },
  eyebrow: {
    color: '#c8ef83',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
  title: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '800',
    marginTop: 4,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 19,
  },
  time: {
    color: '#d0e1d5',
    fontSize: 10,
  },
  track: {
    height: 5,
    backgroundColor: '#365f4d',
    borderRadius: 3,
    overflow: 'hidden',
    marginTop: 6,
  },
  fill: {
    height: '100%',
    backgroundColor: '#c8ef83',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 25,
    marginTop: 14,
  },
  skipButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  skipText: {
    color: '#d0e1d5',
    fontSize: 8,
    marginTop: -4,
  },
  playButton: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#c8ef83',
    alignItems: 'center',
    justifyContent: 'center',
  },
  speedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  speedLabel: {
    color: '#d0e1d5',
    fontSize: 10,
  },
  speedChip: {
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: '#176b4b',
  },
  speedChipSelected: {
    backgroundColor: '#3b8666',
    borderWidth: 1,
    borderColor: '#c8ef83',
  },
  speedText: {
    color: '#ffffff',
    fontSize: 9,
    fontWeight: '700',
  },
  loading: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
  },
  loadingText: {
    color: '#d0e1d5',
    fontSize: 10,
  },
});
