import React from 'react';
import {
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { LearningProgress } from '../../progress/types/progress';
import { Card } from '../../../components/ui/Card';

export function ProgressCard({
  progress,
}: {
  progress: LearningProgress;
}) {
  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Your learning progress</Text>
          <Text style={styles.subtitle}>Your journey starts here</Text>
        </View>
        <View style={styles.icon}>
          <Ionicons name="stats-chart-outline" size={20} color="#176b4b" />
        </View>
      </View>

      <View style={styles.numbers}>
        <Text style={styles.percentage}>{progress.percentage}%</Text>
        <Text style={styles.status}>
          {progress.percentage === 0
            ? 'Just getting started'
            : progress.percentage === 100
            ? 'Programme complete'
            : 'Making progress'}
        </Text>
      </View>

      <View style={styles.track}>
        <View
          style={[
            styles.fill,
            { width: `${progress.percentage}%` },
          ]}
        />
      </View>

      <View style={styles.stats}>
        {[
          [progress.lessons_completed, 'Lessons completed'],
          [progress.stories_listened, 'Stories listened'],
          [progress.quizzes_completed, 'Quizzes completed'],
        ].map(([value, label], index) => (
          <React.Fragment key={label}>
            {index > 0 && <View style={styles.divider} />}
            <View style={styles.stat}>
              <Text style={styles.statNumber}>{value}</Text>
              <Text style={styles.statLabel}>{label}</Text>
            </View>
          </React.Fragment>
        ))}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginHorizontal: 18, marginBottom: 16, padding: 18 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { color: '#10251f', fontSize: 16, fontWeight: '800' },
  subtitle: { color: '#64756e', fontSize: 12, marginTop: 3 },
  icon: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#edf5e7', alignItems: 'center', justifyContent: 'center' },
  numbers: { flexDirection: 'row', alignItems: 'baseline', marginTop: 16 },
  percentage: { color: '#176b4b', fontSize: 34, fontWeight: '900' },
  status: { color: '#64756e', fontSize: 12, marginLeft: 10 },
  track: { height: 7, borderRadius: 4, backgroundColor: '#edf0e9', overflow: 'hidden', marginTop: 10 },
  fill: { height: '100%', backgroundColor: '#176b4b', borderRadius: 4 },
  stats: { flexDirection: 'row', alignItems: 'center', marginTop: 16 },
  stat: { flex: 1, alignItems: 'center' },
  statNumber: { color: '#10251f', fontSize: 18, fontWeight: '900' },
  statLabel: { color: '#64756e', fontSize: 10, textAlign: 'center', marginTop: 4 },
  divider: { width: 1, height: 38, backgroundColor: '#e3e9e2' },
});
