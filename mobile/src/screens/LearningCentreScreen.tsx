
import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { fetchLearningPaths, type LearningPath, type Lesson } from './services/learningApi';
import TwoSalariesLearningScreen from './TwoSalariesLearningScreen';

const COLORS = {
  ink: '#10251f',
  muted: '#64756e',
  green: '#176b4b',
  darkGreen: '#0d4935',
  lime: '#c8ef83',
  cream: '#f7f8f2',
  white: '#ffffff',
  line: '#e3e9e2',
  gold: '#f1c66d',
};

const CATEGORIES = [
  'All',
  'Money Basics',
  'Budgeting',
  'Saving',
  'Borrowing',
  'Business',
];

type LearningCentreScreenProps = {
  userId?: string;
};

export default function LearningCentreScreen({
  userId,
 

}: LearningCentreScreenProps) {

  const [learningPaths, setLearningPaths] = useState<LearningPath[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const loadLearningPaths = async () => {
    setIsLoading(true);
    setLoadError(null);

    try {
      const paths = await fetchLearningPaths();
      setLearningPaths(paths);
    } catch (error) {
      setLoadError(
        error instanceof Error
          ? error.message
          : 'Unable to load learning programmes. Please try again.',
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadLearningPaths();
  }, []);
  const [selectedPath, setSelectedPath] =
    useState<LearningPath | null>(null);

  const [selectedLesson, setSelectedLesson] =
    useState<Lesson | null>(null);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [level, setLevel] = useState('All Levels');


  const filteredPaths = useMemo(() => {
    const query = search.trim().toLowerCase();

    return learningPaths.filter(path => {
      const matchesCategory =
        category === 'All' || path.category === category;

      const matchesLevel =
        level === 'All Levels' || path.level === level;

      const matchesSearch =
        !query ||
        path.title.toLowerCase().includes(query) ||
        path.subtitle.toLowerCase().includes(query) ||
        path.description.toLowerCase().includes(query) ||
        path.category.toLowerCase().includes(query);

      return matchesCategory && matchesLevel && matchesSearch;
    });
  }, [learningPaths, search, category, level]);

  const totalLessons = learningPaths.reduce(
    (total, path) => total + path.lessons.length,
    0,
  );

  const Header = ({
    title,
    subtitle,
    onBack,
  }: {
    title: string;
    subtitle: string;
    onBack?: () => void;
  }) => (
    <View style={styles.header}>
      <View style={styles.headerTop}>
        {onBack ? (
          <TouchableOpacity
            style={styles.backButton}
            onPress={onBack}
          >
            <Ionicons name="arrow-back" size={21} color={COLORS.ink} />
          </TouchableOpacity>
        ) : (
          <View style={styles.brandMark}>
            <Ionicons name="leaf" size={20} color={COLORS.lime} />
          </View>
        )}

        <View style={{ flex: 1 }}>
          <Text style={styles.brandText}>FINSTORY LEARNING</Text>
          <Text style={styles.headerTitle}>{title}</Text>
        </View>

        <View style={styles.headerIcon}>
          <Ionicons name="book-outline" size={21} color={COLORS.green} />
        </View>
      </View>

      <Text style={styles.headerSubtitle}>{subtitle}</Text>
    </View>
  );

  const renderCatalogue = () => (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      {isLoading && learningPaths.length > 0 && (
        <Text style={styles.refreshMessage}>Refreshing learning programmes...</Text>
      )}
      {loadError && learningPaths.length > 0 && (
        <TouchableOpacity onPress={loadLearningPaths} style={styles.refreshError}>
          <Text style={styles.refreshErrorText}>Could not refresh. Tap to try again.</Text>
        </TouchableOpacity>
      )}
      <Header
        title="Learning Centre"
        subtitle="Build practical financial knowledge, one lesson at a time."
      />

      <View style={styles.introCard}>
        <View style={styles.introText}>
          <Text style={styles.introEyebrow}>YOUR LEARNING JOURNEY</Text>
          <Text style={styles.introTitle}>
            Learn skills that work in real life.
          </Text>
          <Text style={styles.introDescription}>
            Follow structured learning paths designed to help you
            understand money and make informed financial decisions.
          </Text>
        </View>

        <View style={styles.introIcon}>
          <Ionicons name="school-outline" size={36} color={COLORS.lime} />
        </View>
      </View>

      <View style={styles.overviewRow}>
        <View style={styles.overviewCard}>
          <Ionicons name="albums-outline" size={21} color={COLORS.green} />
          <Text style={styles.overviewNumber}>
            {learningPaths.length}
          </Text>
          <Text style={styles.overviewLabel}>Learning paths</Text>
        </View>

        <View style={styles.overviewCard}>
          <Ionicons name="book-outline" size={21} color={COLORS.green} />
          <Text style={styles.overviewNumber}>{totalLessons}</Text>
          <Text style={styles.overviewLabel}>Lessons available</Text>
        </View>

        <View style={styles.overviewCard}>
          <Ionicons name="time-outline" size={21} color={COLORS.green} />
          <Text style={styles.overviewNumber}>3</Text>
          <Text style={styles.overviewLabel}>Learning levels</Text>
        </View>
      </View>

      <View style={styles.sectionHeading}>
        <View>
          <Text style={styles.sectionTitle}>Explore learning paths</Text>
          <Text style={styles.sectionSubtitle}>
            Choose an area you want to improve.
          </Text>
        </View>
      </View>

      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={20} color={COLORS.muted} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search learning paths..."
          placeholderTextColor={COLORS.muted}
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Ionicons name="close-circle" size={19} color={COLORS.muted} />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterRow}
      >
        {CATEGORIES.map(item => (
          <TouchableOpacity
            key={item}
            style={[
              styles.filterChip,
              category === item && styles.filterChipActive,
            ]}
            onPress={() => setCategory(item)}
          >
            <Text
              style={[
                styles.filterText,
                category === item && styles.filterTextActive,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.levelRow}>
        {['All Levels', 'Beginner', 'Intermediate', 'Advanced'].map(item => (
          <TouchableOpacity
            key={item}
            onPress={() => setLevel(item)}
            style={[
              styles.levelChip,
              level === item && styles.levelChipActive,
            ]}
          >
            <Text
              style={[
                styles.levelText,
                level === item && styles.levelTextActive,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.resultsHeading}>
        <Text style={styles.sectionTitle}>Available programmes</Text>
        <Text style={styles.resultsCount}>
          {filteredPaths.length} programmes
        </Text>
      </View>

      {filteredPaths.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons
            name="search-outline"
            size={34}
            color={COLORS.muted}
          />
          <Text style={styles.emptyTitle}>No learning paths found</Text>
          <Text style={styles.emptyText}>
            Try another search term or change your filters.
          </Text>
          <TouchableOpacity
            onPress={() => {
              setSearch('');
              setCategory('All');
              setLevel('All Levels');
            }}
          >
            <Text style={styles.resetText}>Clear filters</Text>
          </TouchableOpacity>
        </View>
      ) : (
        filteredPaths.map(path => (
          <TouchableOpacity
            key={path.id}
            style={styles.pathCard}
            onPress={() => setSelectedPath(path)}
            activeOpacity={0.85}
          >
            <View
              style={[
                styles.pathIcon,
                { backgroundColor: path.color },
              ]}
            >
              <Ionicons name={path.icon} size={27} color={COLORS.green} />
            </View>

            <View style={styles.pathBody}>
              <View style={styles.pathCategoryRow}>
                <Text style={styles.pathCategory}>{path.category}</Text>
                <View style={styles.levelBadge}>
                  <Text style={styles.levelBadgeText}>{path.level}</Text>
                </View>
              </View>

              <Text style={styles.pathTitle}>{path.title}</Text>
              <Text style={styles.pathSubtitle}>{path.subtitle}</Text>
              <Text style={styles.pathDescription} numberOfLines={2}>
                {path.description}
              </Text>

              <View style={styles.pathFooter}>
                <View style={styles.metaItem}>
                  <Ionicons
                    name="book-outline"
                    size={14}
                    color={COLORS.muted}
                  />
                  <Text style={styles.metaText}>
                    {path.lessons.length} lessons
                  </Text>
                </View>

                <View style={styles.metaItem}>
                  <Ionicons
                    name="time-outline"
                    size={14}
                    color={COLORS.muted}
                  />
                  <Text style={styles.metaText}>{path.duration}</Text>
                </View>

                <View style={styles.pathArrow}>
                  <Ionicons
                    name="arrow-forward"
                    size={17}
                    color={COLORS.green}
                  />
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))
      )}

      <Text style={styles.footer}>
        FINSTORY • EDUCATION × ENTERTAINMENT × TECHNOLOGY
      </Text>
    </ScrollView>
  );

  const renderPathDetails = () => {
    if (!selectedPath) return null;

    return (
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Header
          title="Programme overview"
          subtitle="Review the learning outcomes and course content."
          onBack={() => setSelectedPath(null)}
        />

        <View style={styles.courseHero}>
          <View
            style={[
              styles.courseIcon,
              { backgroundColor: selectedPath.color },
            ]}
          >
            <Ionicons
              name={selectedPath.icon}
              size={34}
              color={COLORS.green}
            />
          </View>

          <Text style={styles.courseCategory}>
            {selectedPath.category.toUpperCase()}
          </Text>

          <Text style={styles.courseTitle}>{selectedPath.title}</Text>
          <Text style={styles.courseDescription}>
            {selectedPath.description}
          </Text>

          <View style={styles.courseMetaRow}>
            <View style={styles.courseMeta}>
              <Ionicons name="stats-chart-outline" size={16} color={COLORS.lime} />
              <Text style={styles.courseMetaText}>
                {selectedPath.level}
              </Text>
            </View>

            <View style={styles.courseMeta}>
              <Ionicons name="book-outline" size={16} color={COLORS.lime} />
              <Text style={styles.courseMetaText}>
                {selectedPath.lessons.length} lessons
              </Text>
            </View>

            <View style={styles.courseMeta}>
              <Ionicons name="time-outline" size={16} color={COLORS.lime} />
              <Text style={styles.courseMetaText}>
                {selectedPath.duration}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.detailSection}>
          <Text style={styles.sectionTitle}>What you will learn</Text>
          <Text style={styles.sectionSubtitle}>
            By completing this programme, you should be able to:
          </Text>

          {selectedPath.outcomes.map((outcome, index) => (
            <View key={index} style={styles.outcomeRow}>
              <View style={styles.outcomeIcon}>
                <Ionicons
                  name="checkmark"
                  size={16}
                  color={COLORS.green}
                />
              </View>
              <Text style={styles.outcomeText}>{outcome}</Text>
            </View>
          ))}
        </View>

        <View style={styles.detailSection}>
          <View style={styles.resultsHeading}>
            <View>
              <Text style={styles.sectionTitle}>Programme curriculum</Text>
              <Text style={styles.sectionSubtitle}>
                Lessons arranged in a learning sequence.
              </Text>
            </View>
            <Text style={styles.resultsCount}>
              {selectedPath.lessons.length} lessons
            </Text>
          </View>

          {selectedPath.lessons.map((lesson, index) => (
            <TouchableOpacity
              key={lesson.id}
              style={styles.lessonRow}
              onPress={() => setSelectedLesson(lesson)}
              activeOpacity={0.8}
            >
              <View style={styles.lessonNumber}>
                <Text style={styles.lessonNumberText}>
                  {String(index + 1).padStart(2, '0')}
                </Text>
              </View>

              <View style={styles.lessonInfo}>
                <Text style={styles.lessonTitle}>{lesson.title}</Text>
                <Text style={styles.lessonDescription}>
                  {lesson.description}
                </Text>
                <View style={styles.lessonDuration}>
                  <Ionicons
                    name="time-outline"
                    size={13}
                    color={COLORS.muted}
                  />
                  <Text style={styles.lessonDurationText}>
                    {lesson.duration} min
                  </Text>
                </View>
              </View>

              <Ionicons
                name="chevron-forward"
                size={20}
                color={COLORS.muted}
              />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.noteCard}>
          <Ionicons
            name="information-circle-outline"
            size={20}
            color={COLORS.green}
          />
          <Text style={styles.noteText}>
            Work through the lessons in order. Take time to understand
            each topic and apply the ideas to everyday financial decisions.
          </Text>
        </View>
      </ScrollView>
    );
  };

  const renderLesson = () => {
    if (!selectedLesson) return null;

    return (
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Header
          title="Lesson"
          subtitle="Read, understand and apply what you learn."
          onBack={() => setSelectedLesson(null)}
        />

        <View style={styles.lessonHero}>
          <View style={styles.lessonLabel}>
            <Ionicons name="book-outline" size={15} color={COLORS.lime} />
            <Text style={styles.lessonLabelText}>FINANCIAL LESSON</Text>
          </View>

          <Text style={styles.lessonHeroTitle}>
            {selectedLesson.title}
          </Text>

          <View style={styles.lessonHeroMeta}>
            <Ionicons name="time-outline" size={15} color="#d0e1d5" />
            <Text style={styles.lessonHeroMetaText}>
              {selectedLesson.duration} minutes
            </Text>
          </View>
        </View>

        <View style={styles.detailSection}>
          <Text style={styles.sectionTitle}>Lesson overview</Text>
          <Text style={styles.lessonOverviewText}>
            {selectedLesson.description}
          </Text>
        </View>

        <View style={styles.detailSection}>
          <Text style={styles.sectionTitle}>Learning objectives</Text>
          <Text style={styles.sectionSubtitle}>
            After this lesson, you should be able to:
          </Text>

          {selectedLesson.objectives.map((objective, index) => (
            <View key={index} style={styles.outcomeRow}>
              <View style={styles.outcomeIcon}>
                <Ionicons
                  name="checkmark"
                  size={16}
                  color={COLORS.green}
                />
              </View>
              <Text style={styles.outcomeText}>{objective}</Text>
            </View>
          ))}
        </View>

        <View style={styles.detailSection}>
          <Text style={styles.sectionTitle}>Lesson content</Text>

          {selectedLesson.content.map((paragraph, index) => (
            <View key={index} style={styles.paragraphBlock}>
              {index === 0 && (
                <Text style={styles.paragraphHeading}>Introduction</Text>
              )}
              <Text style={styles.paragraphText}>{paragraph}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity
          style={styles.completeButton}
          onPress={() => {
            setSelectedLesson(null);
          }}
        >
          <Text style={styles.completeButtonText}>Back to programme</Text>
          <Ionicons
            name="arrow-forward"
            size={18}
            color={COLORS.darkGreen}
          />
        </TouchableOpacity>

        <Text style={styles.footer}>
          FINSTORY • KEEP LEARNING. KEEP GROWING.
        </Text>
      </ScrollView>
    );
  };

  if (isLoading && learningPaths.length === 0) {
    return (
      <View style={styles.stateContainer}>
        <ActivityIndicator size="large" color={COLORS.green} />
        <Text style={styles.stateTitle}>Loading Learning Centre</Text>
        <Text style={styles.stateMessage}>Getting your learning programmes from the server...</Text>
      </View>
    );
  }

  if (loadError && learningPaths.length === 0) {
    return (
      <View style={styles.stateContainer}>
        <Ionicons name="cloud-offline-outline" size={42} color={COLORS.muted} />
        <Text style={styles.stateTitle}>Could not load programmes</Text>
        <Text style={styles.stateMessage}>{loadError}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={loadLearningPaths}>
          <Text style={styles.retryButtonText}>Try again</Text>
        </TouchableOpacity>
      </View>
    );
  }

return (
  <View style={styles.container}>
    {selectedLesson
      ? selectedLesson.title.trim().toLowerCase() === 'understanding money'
        ? (
            <TwoSalariesLearningScreen
              lesson={selectedLesson}
              onBack={() => setSelectedLesson(null)}
            />
          )
        : renderLesson()
      : selectedPath
      ? renderPathDetails()
      : renderCatalogue()}
  </View>
);
}

const styles = StyleSheet.create({
  stateContainer: {
    flex: 1,
    backgroundColor: COLORS.cream,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
  },
  stateTitle: {
    color: COLORS.ink,
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: 18,
  },
  stateMessage: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 9,
  },
  retryButton: {
    backgroundColor: COLORS.darkGreen,
    borderRadius: 12,
    paddingHorizontal: 25,
    paddingVertical: 13,
    marginTop: 22,
  },
  retryButtonText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '800',
  },
  refreshMessage: {
    color: COLORS.muted,
    fontSize: 11,
    marginBottom: 10,
  },
  refreshError: {
    backgroundColor: '#fff3dc',
    borderRadius: 10,
    padding: 11,
    marginBottom: 12,
  },
  refreshErrorText: {
    color: COLORS.ink,
    fontSize: 11,
    fontWeight: '700',
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },
  content: {
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 30,
  },
  header: {
    marginBottom: 20,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  brandMark: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: COLORS.darkGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandText: {
    color: COLORS.green,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.3,
    marginBottom: 3,
  },
  headerTitle: {
    color: COLORS.ink,
    fontSize: 23,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 9,
  },
  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: '#e9f4e9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  introCard: {
    backgroundColor: COLORS.darkGreen,
    borderRadius: 22,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    overflow: 'hidden',
  },
  introText: {
    flex: 1,
  },
  introEyebrow: {
    color: COLORS.lime,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 9,
  },
  introTitle: {
    color: COLORS.white,
    fontSize: 21,
    lineHeight: 27,
    fontWeight: '800',
    maxWidth: 230,
  },
  introDescription: {
    color: '#d0e1d5',
    fontSize: 11,
    lineHeight: 18,
    marginTop: 9,
    maxWidth: 245,
  },
  introIcon: {
    width: 55,
    height: 55,
    borderRadius: 18,
    backgroundColor: 'rgba(200,239,131,0.13)',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  overviewRow: {
    flexDirection: 'row',
    gap: 9,
    marginBottom: 28,
  },
  overviewCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 15,
    paddingVertical: 13,
    paddingHorizontal: 9,
  },
  overviewNumber: {
    color: COLORS.ink,
    fontSize: 19,
    fontWeight: '800',
    marginTop: 7,
  },
  overviewLabel: {
    color: COLORS.muted,
    fontSize: 9,
    marginTop: 3,
  },
  sectionHeading: {
    marginBottom: 14,
  },
  sectionTitle: {
    color: COLORS.ink,
    fontSize: 16,
    fontWeight: '800',
  },
  sectionSubtitle: {
    color: COLORS.muted,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 5,
  },
  searchBox: {
    height: 49,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 10,
    marginBottom: 14,
  },
  searchInput: {
    flex: 1,
    color: COLORS.ink,
    fontSize: 12,
    paddingVertical: 0,
  },
  filterRow: {
    gap: 8,
    paddingBottom: 12,
  },
  filterChip: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 20,
    paddingHorizontal: 13,
    paddingVertical: 9,
  },
  filterChipActive: {
    backgroundColor: COLORS.darkGreen,
    borderColor: COLORS.darkGreen,
  },
  filterText: {
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: '700',
  },
  filterTextActive: {
    color: COLORS.white,
  },
  levelRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginBottom: 22,
  },
  levelChip: {
    backgroundColor: '#edf1eb',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  levelChipActive: {
    backgroundColor: '#dcebd8',
  },
  levelText: {
    color: COLORS.muted,
    fontSize: 9,
    fontWeight: '700',
  },
  levelTextActive: {
    color: COLORS.darkGreen,
  },
  resultsHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 13,
  },
  resultsCount: {
    color: COLORS.green,
    fontSize: 10,
    fontWeight: '700',
  },
  pathCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 15,
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  pathIcon: {
    width: 49,
    height: 49,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pathBody: {
    flex: 1,
  },
  pathCategoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 7,
  },
  pathCategory: {
    color: COLORS.green,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  levelBadge: {
    backgroundColor: '#edf3e9',
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 4,
  },
  levelBadgeText: {
    color: COLORS.darkGreen,
    fontSize: 8,
    fontWeight: '700',
  },
  pathTitle: {
    color: COLORS.ink,
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 19,
  },
  pathSubtitle: {
    color: COLORS.green,
    fontSize: 10,
    fontWeight: '600',
    marginTop: 3,
  },
  pathDescription: {
    color: COLORS.muted,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 7,
  },
  pathFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    marginTop: 13,
    paddingTop: 11,
    borderTopWidth: 1,
    borderTopColor: COLORS.line,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    color: COLORS.muted,
    fontSize: 9,
  },
  pathArrow: {
    marginLeft: 'auto',
  },
  emptyState: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 28,
    alignItems: 'center',
  },
  emptyTitle: {
    color: COLORS.ink,
    fontSize: 15,
    fontWeight: '800',
    marginTop: 12,
  },
  emptyText: {
    color: COLORS.muted,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 17,
  },
  resetText: {
    color: COLORS.green,
    fontSize: 11,
    fontWeight: '800',
    marginTop: 14,
  },
  courseHero: {
    backgroundColor: COLORS.darkGreen,
    borderRadius: 22,
    padding: 20,
    marginBottom: 24,
  },
  courseIcon: {
    width: 58,
    height: 58,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 17,
  },
  courseCategory: {
    color: COLORS.lime,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.1,
  },
  courseTitle: {
    color: COLORS.white,
    fontSize: 23,
    lineHeight: 29,
    fontWeight: '800',
    marginTop: 8,
  },
  courseDescription: {
    color: '#d0e1d5',
    fontSize: 11,
    lineHeight: 19,
    marginTop: 10,
  },
  courseMetaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.15)',
    paddingTop: 15,
    marginTop: 18,
  },
  courseMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  courseMetaText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '600',
  },
  detailSection: {
    marginBottom: 25,
  },
  outcomeRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginTop: 13,
  },
  outcomeIcon: {
    width: 23,
    height: 23,
    borderRadius: 8,
    backgroundColor: '#e4f1df',
    alignItems: 'center',
    justifyContent: 'center',
  },
  outcomeText: {
    flex: 1,
    color: COLORS.ink,
    fontSize: 11,
    lineHeight: 18,
    paddingTop: 2,
  },
  lessonRow: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 15,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    marginTop: 10,
  },
  lessonNumber: {
    width: 37,
    height: 37,
    borderRadius: 12,
    backgroundColor: '#e9f4e9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lessonNumberText: {
    color: COLORS.green,
    fontSize: 12,
    fontWeight: '800',
  },
  lessonInfo: {
    flex: 1,
  },
  lessonTitle: {
    color: COLORS.ink,
    fontSize: 12,
    fontWeight: '800',
  },
  lessonDescription: {
    color: COLORS.muted,
    fontSize: 10,
    lineHeight: 15,
    marginTop: 4,
  },
  lessonDuration: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 7,
  },
  lessonDurationText: {
    color: COLORS.muted,
    fontSize: 9,
  },
  noteCard: {
    backgroundColor: '#e9f4e9',
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
    marginBottom: 20,
  },
  noteText: {
    flex: 1,
    color: COLORS.darkGreen,
    fontSize: 10,
    lineHeight: 17,
  },
  lessonHero: {
    backgroundColor: COLORS.darkGreen,
    borderRadius: 22,
    padding: 21,
    marginBottom: 24,
  },
  lessonLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  lessonLabelText: {
    color: COLORS.lime,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },
  lessonHeroTitle: {
    color: COLORS.white,
    fontSize: 25,
    lineHeight: 32,
    fontWeight: '800',
    marginTop: 17,
  },
  lessonHeroMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 15,
  },
  lessonHeroMetaText: {
    color: '#d0e1d5',
    fontSize: 10,
  },
  lessonOverviewText: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 20,
    marginTop: 9,
  },
  paragraphBlock: {
    marginTop: 15,
  },
  paragraphHeading: {
    color: COLORS.green,
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 7,
  },
  paragraphText: {
    color: COLORS.ink,
    fontSize: 12,
    lineHeight: 22,
  },
  completeButton: {
    backgroundColor: COLORS.lime,
    borderRadius: 13,
    paddingVertical: 15,
    paddingHorizontal: 17,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginTop: 8,
  },
  completeButtonText: {
    color: COLORS.darkGreen,
    fontSize: 12,
    fontWeight: '800',
  },
  footer: {
    color: COLORS.muted,
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 0.7,
    textAlign: 'center',
    marginTop: 25,
    marginBottom: 10,
  },
});
