
import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const COLORS = {
  ink: '#10251f',
  muted: '#64756e',
  green: '#176b4b',
  darkGreen: '#0d4935',
  lime: '#c8ef83',
  cream: '#f7f8f2',
  white: '#ffffff',
  line: '#e3e9e2',
};

type Lesson = {
  id: number;
  title: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  description: string;
  content: string[];
};

const categories = [
  'All',
  'Money Basics',
  'Budgeting',
  'Saving',
  'Borrowing',
  'Investment',
  'Business',
];

const levels = ['All Levels', 'Beginner', 'Intermediate', 'Advanced'];

const lessons: Lesson[] = [
  {
    id: 1,
    title: 'Understanding Money',
    category: 'Money Basics',
    level: 'Beginner',
    duration: '5 min',
    description: 'Understand what money is and why it is important.',
    content: [
      'What is money?',
      'Money is something people use to pay for goods and services. It makes buying and selling easier.',
      'Why is money important?',
      'Money helps us meet our needs, pay for services, save for the future and support our goals.',
      'Remember: Money is a tool. How you manage it can influence your financial future.',
    ],
  },
  {
    id: 2,
    title: 'Needs and Wants',
    category: 'Money Basics',
    level: 'Beginner',
    duration: '6 min',
    description: 'Learn the difference between things you need and things you want.',
    content: [
      'What are needs?',
      'Needs are things that are important for everyday living, such as food, shelter and basic healthcare.',
      'What are wants?',
      'Wants are things we would like to have but can live without, such as expensive clothes or extra entertainment.',
      'Remember: Understanding the difference between needs and wants can help you make better spending decisions.',
    ],
  },
  {
    id: 3,
    title: 'Introduction to Budgeting',
    category: 'Budgeting',
    level: 'Beginner',
    duration: '8 min',
    description: 'Learn how to plan your income and expenses.',
    content: [
      'What is a budget?',
      'A budget is a plan showing how you intend to use your money over a period of time.',
      'How do you prepare a budget?',
      'Start by identifying your income. Then list your expenses, savings and other financial commitments.',
      'Remember: A good budget helps you understand where your money goes and prevents unnecessary spending.',
    ],
  },
  {
    id: 4,
    title: 'Building a Saving Habit',
    category: 'Saving',
    level: 'Beginner',
    duration: '7 min',
    description: 'Discover practical ways to save money regularly.',
    content: [
      'What is saving?',
      'Saving means keeping part of your income for future needs and goals instead of spending everything you receive.',
      'How can you start saving?',
      'Set a realistic savings target. Decide how much you can put aside regularly and keep your savings separate from spending money.',
      'Remember: Start with an amount you can manage. Consistency is more important than starting with a large amount.',
    ],
  },
  {
    id: 5,
    title: 'Understanding Loans',
    category: 'Borrowing',
    level: 'Intermediate',
    duration: '10 min',
    description: 'Understand loans, interest and repayment responsibilities.',
    content: [
      'What is a loan?',
      'A loan is money borrowed from another person or financial institution with an agreement to repay it.',
      'What is interest?',
      'Interest is the cost of borrowing money. It is usually calculated using an agreed rate.',
      'Remember: Before borrowing, understand the interest, repayment period, fees and whether you can afford the repayments.',
    ],
  },
  {
    id: 6,
    title: 'Introduction to Investment',
    category: 'Investment',
    level: 'Intermediate',
    duration: '10 min',
    description: 'Learn the basic meaning of investing and risk.',
    content: [
      'What is investment?',
      'Investment involves putting money into an asset or activity with the expectation of earning a return over time.',
      'Understanding risk',
      'Investments can increase or decrease in value. Different investments carry different levels of risk.',
      'Remember: Understand an investment before committing your money. Returns are not guaranteed.',
    ],
  },
  {
    id: 7,
    title: 'Starting a Small Business',
    category: 'Business',
    level: 'Beginner',
    duration: '9 min',
    description: 'Explore the basic steps involved in starting a business.',
    content: [
      'Start with an idea',
      'Identify a product or service that people need and are willing to pay for.',
      'Plan your business',
      'Think about your customers, starting costs, selling price and how you will manage the business.',
      'Remember: A business needs planning, proper record keeping and good financial decisions.',
    ],
  },
  {
    id: 8,
    title: 'Managing Business Cash Flow',
    category: 'Business',
    level: 'Advanced',
    duration: '12 min',
    description: 'Understand how money moves in and out of a business.',
    content: [
      'What is cash flow?',
      'Cash flow is the movement of money into and out of a business.',
      'Why does it matter?',
      'A business may make sales but still struggle to pay its bills if cash does not come in at the right time.',
      'Remember: Monitor money received, money spent and upcoming payment obligations.',
    ],
  },
];

export default function LearningCentreScreen() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All Levels');
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  const filteredLessons = useMemo(() => {
    return lessons.filter((lesson) => {
      const matchesSearch =
        lesson.title.toLowerCase().includes(search.toLowerCase()) ||
        lesson.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === 'All' ||
        lesson.category === selectedCategory;

      const matchesLevel =
        selectedLevel === 'All Levels' ||
        lesson.level === selectedLevel;

      return matchesSearch && matchesCategory && matchesLevel;
    });
  }, [search, selectedCategory, selectedLevel]);

  if (selectedLesson) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setSelectedLesson(null)}
          >
            <Ionicons name="arrow-back" size={21} color={COLORS.ink} />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Lesson</Text>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.detailContent}
        >
          <Text style={styles.lessonCategory}>
            {selectedLesson.category.toUpperCase()}
          </Text>

          <Text style={styles.detailTitle}>
            {selectedLesson.title}
          </Text>

          <View style={styles.detailMeta}>
            <Text style={styles.metaText}>{selectedLesson.level}</Text>
            <Text style={styles.metaText}>•</Text>
            <Text style={styles.metaText}>{selectedLesson.duration}</Text>
          </View>

          <Text style={styles.detailDescription}>
            {selectedLesson.description}
          </Text>

          <View style={styles.articleCard}>
            {selectedLesson.content.map((paragraph, index) => {
              const isHeading =
                paragraph === 'What is money?' ||
                paragraph === 'Why is money important?' ||
                paragraph === 'What are needs?' ||
                paragraph === 'What are wants?' ||
                paragraph === 'What is a budget?' ||
                paragraph === 'How do you prepare a budget?' ||
                paragraph === 'What is saving?' ||
                paragraph === 'How can you start saving?' ||
                paragraph === 'What is a loan?' ||
                paragraph === 'What is interest?' ||
                paragraph === 'What is investment?' ||
                paragraph === 'Understanding risk' ||
                paragraph === 'Start with an idea' ||
                paragraph === 'Plan your business' ||
                paragraph === 'What is cash flow?' ||
                paragraph === 'Why does it matter?';

              return (
                <Text
                  key={index}
                  style={isHeading ? styles.articleHeading : styles.articleText}
                >
                  {paragraph}
                </Text>
              );
            })}
          </View>

          <TouchableOpacity
            style={styles.backToLessonsButton}
            onPress={() => setSelectedLesson(null)}
          >
            <Text style={styles.backToLessonsText}>
              Back to all lessons
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerEyebrow}>FINANCIAL EDUCATION</Text>
          <Text style={styles.headerTitle}>Learning Centre</Text>
        </View>

        <View style={styles.headerIcon}>
          <Ionicons name="book-outline" size={23} color={COLORS.green} />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.introCard}>
          <Text style={styles.introTitle}>
            Learn. Understand. Grow.
          </Text>
          <Text style={styles.introDescription}>
            Build your financial knowledge through simple,
            practical lessons.
          </Text>
          <View style={styles.introDecoration}>
            <Ionicons
              name="school-outline"
              size={43}
              color={COLORS.lime}
            />
          </View>
        </View>

        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color={COLORS.muted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search financial lessons..."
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

        <Text style={styles.sectionTitle}>Explore topics</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterList}
        >
          {categories.map((category) => {
            const active = selectedCategory === category;

            return (
              <TouchableOpacity
                key={category}
                style={[styles.filterChip, active && styles.activeFilterChip]}
                onPress={() => setSelectedCategory(category)}
              >
                <Text
                  style={[
                    styles.filterText,
                    active && styles.activeFilterText,
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <Text style={styles.sectionTitle}>Learning level</Text>

        <View style={styles.levelList}>
          {levels.map((level) => {
            const active = selectedLevel === level;

            return (
              <TouchableOpacity
                key={level}
                style={[styles.levelChip, active && styles.activeLevelChip]}
                onPress={() => setSelectedLevel(level)}
              >
                <Text
                  style={[
                    styles.levelText,
                    active && styles.activeLevelText,
                  ]}
                >
                  {level}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.lessonHeading}>
          <View>
            <Text style={styles.sectionTitle}>Available lessons</Text>
            <Text style={styles.lessonCount}>
              {filteredLessons.length} lessons found
            </Text>
          </View>
          <Ionicons name="library-outline" size={22} color={COLORS.green} />
        </View>

        {filteredLessons.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons
              name="search-outline"
              size={35}
              color={COLORS.muted}
            />
            <Text style={styles.emptyTitle}>No lessons found</Text>
            <Text style={styles.emptyDescription}>
              Try another search or select a different topic.
            </Text>
          </View>
        ) : (
          filteredLessons.map((lesson) => (
            <TouchableOpacity
              key={lesson.id}
              style={styles.lessonCard}
              activeOpacity={0.8}
              onPress={() => setSelectedLesson(lesson)}
            >
              <View style={styles.lessonIcon}>
                <Ionicons
                  name="book-outline"
                  size={23}
                  color={COLORS.green}
                />
              </View>

              <View style={styles.lessonInfo}>
                <Text style={styles.lessonCategory}>
                  {lesson.category.toUpperCase()}
                </Text>
                <Text style={styles.lessonTitle}>{lesson.title}</Text>
                <Text style={styles.lessonDescription}>
                  {lesson.description}
                </Text>

                <View style={styles.lessonMeta}>
                  <Text style={styles.metaText}>{lesson.level}</Text>
                  <Text style={styles.metaText}>•</Text>
                  <Text style={styles.metaText}>{lesson.duration}</Text>
                </View>
              </View>

              <Ionicons
                name="chevron-forward"
                size={20}
                color={COLORS.muted}
              />
            </TouchableOpacity>
          ))
        )}

        <Text style={styles.footerText}>
          FINSTORY • LEARN. GROW. PROSPER.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerEyebrow: {
    color: COLORS.green,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  headerTitle: {
    color: COLORS.ink,
    fontSize: 23,
    fontWeight: '800',
    marginTop: 4,
  },
  headerIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: '#e9f4e9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 25,
  },
  introCard: {
    backgroundColor: COLORS.darkGreen,
    borderRadius: 20,
    padding: 20,
    overflow: 'hidden',
    marginBottom: 18,
  },
  introTitle: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: '800',
    maxWidth: 230,
  },
  introDescription: {
    color: '#d0e1d5',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 9,
    maxWidth: 235,
  },
  introDecoration: {
    position: 'absolute',
    right: 19,
    top: 35,
    width: 65,
    height: 65,
    borderRadius: 20,
    backgroundColor: 'rgba(200,239,131,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchContainer: {
    height: 51,
    backgroundColor: COLORS.white,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 23,
  },
  searchInput: {
    flex: 1,
    color: COLORS.ink,
    fontSize: 12,
  },
  sectionTitle: {
    color: COLORS.ink,
    fontSize: 16,
    fontWeight: '800',
  },
  filterList: {
    gap: 8,
    paddingVertical: 13,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
  },
  activeFilterChip: {
    backgroundColor: COLORS.darkGreen,
    borderColor: COLORS.darkGreen,
  },
  filterText: {
    fontSize: 10,
    color: COLORS.muted,
    fontWeight: '600',
  },
  activeFilterText: {
    color: COLORS.white,
  },
  levelList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 12,
    marginBottom: 24,
  },
  levelChip: {
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 9,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
  },
  activeLevelChip: {
    backgroundColor: '#e9f4e9',
    borderColor: COLORS.green,
  },
  levelText: {
    fontSize: 9,
    color: COLORS.muted,
    fontWeight: '600',
  },
  activeLevelText: {
    color: COLORS.green,
    fontWeight: '800',
  },
  lessonHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  lessonCount: {
    fontSize: 10,
    color: COLORS.muted,
    marginTop: 5,
  },
  lessonCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 16,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    marginBottom: 11,
  },
  lessonIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: '#e9f4e9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lessonInfo: {
    flex: 1,
  },
  lessonCategory: {
    color: COLORS.green,
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 0.7,
  },
  lessonTitle: {
    color: COLORS.ink,
    fontSize: 13,
    fontWeight: '800',
    marginTop: 5,
  },
  lessonDescription: {
    color: COLORS.muted,
    fontSize: 10,
    lineHeight: 15,
    marginTop: 4,
  },
  lessonMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 8,
  },
  metaText: {
    color: COLORS.muted,
    fontSize: 9,
  },
  emptyState: {
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 25,
    marginTop: 5,
  },
  emptyTitle: {
    color: COLORS.ink,
    fontSize: 14,
    fontWeight: '800',
    marginTop: 12,
  },
  emptyDescription: {
    color: COLORS.muted,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 6,
  },
  detailContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  detailTitle: {
    color: COLORS.ink,
    fontSize: 25,
    fontWeight: '800',
    marginTop: 10,
    lineHeight: 32,
  },
  detailMeta: {
    flexDirection: 'row',
    gap: 9,
    marginTop: 12,
  },
  detailDescription: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 21,
    marginTop: 17,
  },
  articleCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 17,
    padding: 18,
    marginTop: 22,
  },
  articleHeading: {
    color: COLORS.darkGreen,
    fontSize: 15,
    fontWeight: '800',
    marginTop: 13,
    marginBottom: 7,
  },
  articleText: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 22,
    marginBottom: 10,
  },
  backToLessonsButton: {
    backgroundColor: COLORS.darkGreen,
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  backToLessonsText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '800',
  },
  footerText: {
    color: COLORS.muted,
    fontSize: 8,
    textAlign: 'center',
    letterSpacing: 0.6,
    marginTop: 15,
  },
});
