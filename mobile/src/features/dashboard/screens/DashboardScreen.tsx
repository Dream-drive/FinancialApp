
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import LearningCentreScreen from '../../learning/screens/LearningCentreScreen';
import { getAuthSession } from '../../auth/services/authSession';
import {
  fetchLearningProgress,
  type LearningProgress,
} from '../../progress/services/progressApi';

type DashboardScreenProps = {
  userName?: string;
  onLogout?: () => void;
};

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

type TabName = 'Home' | 'Learn' | 'Stories' | 'Practice' | 'Profile';

export default function DashboardScreen({
  userName = 'there',
  onLogout,
}: DashboardScreenProps) {
  const [activeTab, setActiveTab] = useState<TabName>('Home');
  const [progress, setProgress] = useState<LearningProgress>({
    percentage: 0,
    lessons_completed: 0,
    stories_listened: 0,
    quizzes_completed: 0,
    total_lessons: 0,
  });

  useEffect(() => {
    getAuthSession()
      .then((session) => {
        if (session) {
          return fetchLearningProgress(session);
        }
        return null;
      })
      .then((progressData) => {
        if (progressData) {
          setProgress(progressData);
        }
      })
      .catch((error) => {
        console.log('Unable to load learning progress:', error);
      });
  }, []);

  const firstName = userName.split(' ')[0];

  const quickActions = [
    {
      title: 'Learn',
      subtitle: 'Financial lessons',
      icon: 'book-outline',
      color: '#e9f4e9',
      iconColor: COLORS.green,
      tab: 'Learn' as TabName,
    },
    {
      title: 'Stories',
      subtitle: 'Listen and learn',
      icon: 'headset-outline',
      color: '#fff3dc',
      iconColor: '#a87520',
      tab: 'Stories' as TabName,
    },
    {
      title: 'Simulations',
      subtitle: 'Practise decisions',
      icon: 'calculator-outline',
      color: '#e9efff',
      iconColor: '#536fbd',
      tab: 'Practice' as TabName,
    },
    {
      title: 'Quizzes',
      subtitle: 'Test your knowledge',
      icon: 'help-circle-outline',
      color: '#f5eafa',
      iconColor: '#9560a7',
      tab: 'Practice' as TabName,
    },
  ];

  const tabs: {
    name: TabName;
    icon: keyof typeof Ionicons.glyphMap;
  }[] = [
    { name: 'Home', icon: 'home-outline' },
    { name: 'Learn', icon: 'book-outline' },
    { name: 'Stories', icon: 'headset-outline' },
    { name: 'Practice', icon: 'game-controller-outline' },
    { name: 'Profile', icon: 'person-outline' },
  ];

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        <View style={styles.brandIcon}>
          <Ionicons name="leaf" size={21} color={COLORS.lime} />
        </View>

        <View>
          <Text style={styles.brandName}>FinStory</Text>
          <Text style={styles.brandSubtitle}>LEARN. GROW. PROSPER.</Text>
        </View>
      </View>

      <View style={styles.headerRight}>
        <TouchableOpacity
          style={styles.notificationButton}
          onPress={() => {}}
        >
          <Ionicons
            name="notifications-outline"
            size={22}
            color={COLORS.ink}
          />
          <View style={styles.notificationDot} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.avatar}
          onPress={() => setActiveTab('Profile')}
        >
          <Text style={styles.avatarText}>
            {firstName.charAt(0).toUpperCase()}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderWelcome = () => (
    <View style={styles.welcomeSection}>
      <View>
        <Text style={styles.greeting}>WELCOME BACK</Text>
        <Text style={styles.welcomeTitle}>
          Hello, {firstName}!
        </Text>
        <Text style={styles.welcomeSubtitle}>
          Every smart financial decision starts with knowledge.
        </Text>
      </View>

      <View style={styles.welcomeDecoration}>
        <Ionicons
          name="trending-up"
          size={30}
          color={COLORS.green}
        />
      </View>
    </View>
  );

  const renderHeroCard = () => (
    <View style={styles.heroCard}>
      <View style={styles.heroTop}>
        <View style={styles.heroLabel}>
          <Ionicons
            name="sparkles"
            size={14}
            color={COLORS.lime}
          />
          <Text style={styles.heroLabelText}>
            YOUR FINANCIAL JOURNEY
          </Text>
        </View>

        <View style={styles.heroBadge}>
          <Text style={styles.heroBadgeText}>GET STARTED</Text>
        </View>
      </View>

      <Text style={styles.heroTitle}>
        Build your financial knowledge, one step at a time.
      </Text>

      <Text style={styles.heroDescription}>
        Discover practical lessons, inspiring stories and
        interactive experiences that help you make better
        financial decisions.
      </Text>

      <TouchableOpacity
        style={styles.heroButton}
        onPress={() => setActiveTab('Learn')}
        activeOpacity={0.85}
      >
        <Text style={styles.heroButtonText}>Start learning</Text>
        <Ionicons
          name="arrow-forward"
          size={17}
          color={COLORS.darkGreen}
        />
      </TouchableOpacity>

      <View style={styles.heroCircleOne} />
      <View style={styles.heroCircleTwo} />
    </View>
  );

  const renderProgress = () => (
    <View style={styles.progressCard}>
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.cardTitle}>Your learning progress</Text>
          <Text style={styles.cardSubtitle}>
            Your journey starts here
          </Text>
        </View>

        <View style={styles.progressIcon}>
          <Ionicons
            name="stats-chart-outline"
            size={20}
            color={COLORS.green}
          />
        </View>
      </View>

      <View style={styles.progressNumbers}>
        <Text style={styles.progressPercentage}>{progress.percentage}%</Text>
        <Text style={styles.progressStatus}>
          {progress.percentage === 0
            ? 'Just getting started'
            : progress.percentage === 100
            ? 'Programme complete'
            : 'Making progress'}
        </Text>
      </View>

      <View style={styles.progressTrack}>
        <View
          style={[
            styles.progressFill,
            { width: `${progress.percentage}%` },
          ]}
        />
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{progress.lessons_completed}</Text>
          <Text style={styles.statLabel}>Lessons completed</Text>
        </View>

        <View style={styles.statDivider} />

        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{progress.stories_listened}</Text>
          <Text style={styles.statLabel}>Stories listened</Text>
        </View>

        <View style={styles.statDivider} />

        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{progress.quizzes_completed}</Text>
          <Text style={styles.statLabel}>Quizzes completed</Text>
        </View>
      </View>
    </View>
  );

  const renderQuickActions = () => (
    <View style={styles.section}>
      <View style={styles.sectionHeadingRow}>
        <View>
          <Text style={styles.sectionTitle}>Explore learning</Text>
          <Text style={styles.sectionDescription}>
            Choose how you want to grow today.
          </Text>
        </View>

        <Ionicons
          name="apps-outline"
          size={22}
          color={COLORS.muted}
        />
      </View>

      <View style={styles.quickGrid}>
        {quickActions.map((item) => (
          <TouchableOpacity
            key={item.title}
            style={styles.quickCard}
            onPress={() => setActiveTab(item.tab)}
            activeOpacity={0.8}
          >
            <View
              style={[
                styles.quickIcon,
                { backgroundColor: item.color },
              ]}
            >
              <Ionicons
                name={item.icon as keyof typeof Ionicons.glyphMap}
                size={25}
                color={item.iconColor}
              />
            </View>

            <Text style={styles.quickTitle}>{item.title}</Text>
            <Text style={styles.quickSubtitle}>{item.subtitle}</Text>

            <View style={styles.quickArrow}>
              <Ionicons
                name="arrow-forward"
                size={14}
                color={COLORS.muted}
              />
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderFeaturedStory = () => (
    <View style={styles.section}>
      <View style={styles.sectionHeadingRow}>
        <View>
          <Text style={styles.sectionTitle}>Featured story</Text>
          <Text style={styles.sectionDescription}>
            Financial lessons through real-life stories.
          </Text>
        </View>

        <TouchableOpacity onPress={() => setActiveTab('Stories')}>
          <Text style={styles.seeAll}>See all</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.storyCard}
        onPress={() => setActiveTab('Stories')}
        activeOpacity={0.85}
      >
        <View style={styles.storyArtwork}>
          <View style={styles.storyArtworkCircle}>
            <Ionicons
              name="wallet-outline"
              size={39}
              color={COLORS.lime}
            />
          </View>

          <View style={styles.storyPlay}>
            <Ionicons
              name="play"
              size={19}
              color={COLORS.darkGreen}
            />
          </View>

          <Text style={styles.storyArtworkLabel}>FINANCIAL STORIES</Text>
        </View>

        <View style={styles.storyContent}>
          <View style={styles.storyTag}>
            <Text style={styles.storyTagText}>MONEY MINDSET</Text>
          </View>

          <Text style={styles.storyTitle}>The Two Salaries</Text>

          <Text style={styles.storyDescription}>
            Two people. The same salary. Two different
            financial futures. Discover the difference.
          </Text>

          <View style={styles.storyFooter}>
            <View style={styles.storyMeta}>
              <Ionicons
                name="headset-outline"
                size={15}
                color={COLORS.muted}
              />
              <Text style={styles.storyMetaText}>Audio story</Text>
            </View>

            <View style={styles.storyMeta}>
              <Ionicons
                name="time-outline"
                size={15}
                color={COLORS.muted}
              />
              <Text style={styles.storyMetaText}>5 min</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );

  const renderContinueLearning = () => (
    <View style={styles.section}>
      <View style={styles.sectionHeadingRow}>
        <View>
          <Text style={styles.sectionTitle}>Start with the basics</Text>
          <Text style={styles.sectionDescription}>
            Build strong financial habits.
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.lessonCard}
        onPress={() => setActiveTab('Learn')}
        activeOpacity={0.8}
      >
        <View style={styles.lessonIcon}>
          <Ionicons
            name="wallet"
            size={25}
            color={COLORS.green}
          />
        </View>

        <View style={styles.lessonText}>
          <Text style={styles.lessonCategory}>BEGINNER LESSON</Text>
          <Text style={styles.lessonTitle}>
            Understanding Money
          </Text>
          <Text style={styles.lessonDescription}>
            Learn what money is and how to manage it wisely.
          </Text>
        </View>

        <Ionicons
          name="chevron-forward"
          size={20}
          color={COLORS.muted}
        />
      </TouchableOpacity>
    </View>
  );

  const renderDailyTip = () => (
    <View style={styles.tipCard}>
      <View style={styles.tipTop}>
        <View style={styles.tipIcon}>
          <Ionicons
            name="bulb"
            size={19}
            color={COLORS.darkGreen}
          />
        </View>

        <Text style={styles.tipLabel}>TODAY'S MONEY TIP</Text>
      </View>

      <Text style={styles.tipTitle}>
        Pay yourself first.
      </Text>

      <Text style={styles.tipDescription}>
        Before spending your income, set aside a portion
        for savings. Even a small amount saved regularly
        can make a difference.
      </Text>

      <View style={styles.tipFooter}>
        <Text style={styles.tipFooterText}>
          Small habits. Better financial future.
        </Text>
        <Ionicons
          name="leaf-outline"
          size={19}
          color={COLORS.darkGreen}
        />
      </View>
    </View>
  );

  const renderHome = () => (
    <View style={styles.homeContainer}>
      {/* This header stays fixed while the content below it scrolls. */}
      <View style={styles.fixedHeader}>
        {renderHeader()}
      </View>

      <ScrollView
        style={styles.homeScrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {renderWelcome()}
        {renderHeroCard()}
        {renderProgress()}
        {renderQuickActions()}
        {renderFeaturedStory()}
        {renderContinueLearning()}
        {renderDailyTip()}

        <Text style={styles.footerText}>
          FINSTORY  •  EDUCATION × ENTERTAINMENT × TECHNOLOGY
        </Text>
      </ScrollView>
    </View>
  );

  const renderOtherTab = () => {
    if (activeTab === 'Learn') {
  return <LearningCentreScreen />;
}
    const tabInfo: Record<
      Exclude<TabName, 'Home'>,
      {
        title: string;
        description: string;
        icon: keyof typeof Ionicons.glyphMap;
      }
    > = {
      Learn: {
        title: 'Learning Centre',
        description:
          'Explore financial lessons and build your knowledge step by step.',
        icon: 'book-outline',
      },
      Stories: {
        title: 'Financial Stories',
        description:
          'Discover relatable stories that make financial education interesting.',
        icon: 'headset-outline',
      },
      Practice: {
        title: 'Practice Centre',
        description:
          'Test your decisions through financial simulations and quizzes.',
        icon: 'game-controller-outline',
      },
      Profile: {
        title: 'Your Profile',
        description:
          'Manage your account and view your learning journey.',
        icon: 'person-outline',
      },
    };

    const info = tabInfo[activeTab as Exclude<TabName, 'Home'>];

    return (
      <View style={styles.otherTabContainer}>
        <View style={styles.otherTabHeader}>
          <View style={styles.headerLeft}>
            <View style={styles.brandIcon}>
              <Ionicons name="leaf" size={21} color={COLORS.lime} />
            </View>
            <Text style={styles.brandName}>FinStory</Text>
          </View>
        </View>

        <View style={styles.otherTabContent}>
          <View style={styles.otherTabIcon}>
            <Ionicons
              name={info.icon}
              size={42}
              color={COLORS.green}
            />
          </View>

          <Text style={styles.otherTabTitle}>{info.title}</Text>
          <Text style={styles.otherTabDescription}>
            {info.description}
          </Text>

          <View style={styles.comingSoonBadge}>
            <Text style={styles.comingSoonText}>
              SECTION READY FOR DEVELOPMENT
            </Text>
          </View>

          {activeTab === 'Profile' && (
            <TouchableOpacity
              style={styles.logoutButton}
              onPress={onLogout}
            >
              <Ionicons
                name="log-out-outline"
                size={19}
                color="#b74747"
              />
              <Text style={styles.logoutText}>Log out</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={styles.backHomeButton}
            onPress={() => setActiveTab('Home')}
          >
            <Ionicons
              name="home-outline"
              size={18}
              color={COLORS.white}
            />
            <Text style={styles.backHomeText}>Back to Home</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Expo StatusBar: no backgroundColor prop is needed. The safe area
          behind the status bar uses the cream background from safeArea. */}
      <StatusBar style="dark" />

      <View style={styles.container}>
        <View style={styles.mainContent}>
          {activeTab === 'Home' ? renderHome() : renderOtherTab()}
        </View>

        <View style={styles.bottomNavigation}>
          {tabs.map((tab) => {
            const isActive = activeTab === tab.name;

            return (
              <TouchableOpacity
                key={tab.name}
                style={styles.navItem}
                onPress={() => setActiveTab(tab.name)}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.navIconContainer,
                    isActive && styles.navIconActive,
                  ]}
                >
                  <Ionicons
                    name={
                      isActive
                        ? (tab.name === 'Home'
                            ? 'home'
                            : tab.name === 'Learn'
                            ? 'book'
                            : tab.name === 'Stories'
                            ? 'headset'
                            : tab.name === 'Practice'
                            ? 'game-controller'
                            : 'person')
                        : tab.icon
                    }
                    size={21}
                    color={
                      isActive ? COLORS.green : COLORS.muted
                    }
                  />
                </View>

                <Text
                  style={[
                    styles.navLabel,
                    isActive && styles.navLabelActive,
                  ]}
                >
                  {tab.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },

  container: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },

  mainContent: {
    flex: 1,
  },

  homeContainer: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },

  fixedHeader: {
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: COLORS.cream,
  },

  homeScrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 0,
    paddingBottom: 28,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 28,
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  brandIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: COLORS.darkGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },

  brandName: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.ink,
    letterSpacing: -0.5,
  },

  brandSubtitle: {
    fontSize: 8,
    fontWeight: '700',
    color: COLORS.muted,
    letterSpacing: 1.1,
    marginTop: 2,
  },

  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  notificationButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.line,
  },

  notificationDot: {
    position: 'absolute',
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: '#e36c5e',
    top: 9,
    right: 10,
  },

  avatar: {
    width: 42,
    height: 42,
    borderRadius: 15,
    backgroundColor: COLORS.lime,
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarText: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.darkGreen,
  },

  welcomeSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 22,
  },

  greeting: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.green,
    letterSpacing: 1.4,
    marginBottom: 6,
  },

  welcomeTitle: {
    fontSize: 27,
    fontWeight: '800',
    color: COLORS.ink,
    letterSpacing: -0.8,
  },

  welcomeSubtitle: {
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 6,
    maxWidth: 255,
    lineHeight: 18,
  },

  welcomeDecoration: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: '#e7f1e5',
    alignItems: 'center',
    justifyContent: 'center',
  },

  heroCard: {
    backgroundColor: COLORS.darkGreen,
    borderRadius: 24,
    padding: 22,
    marginBottom: 18,
    overflow: 'hidden',
  },

  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 19,
  },

  heroLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  heroLabelText: {
    color: COLORS.lime,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.1,
  },

  heroBadge: {
    backgroundColor: 'rgba(200,239,131,0.15)',
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 8,
  },

  heroBadgeText: {
    color: COLORS.lime,
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 0.6,
  },

  heroTitle: {
    color: COLORS.white,
    fontSize: 23,
    fontWeight: '800',
    lineHeight: 31,
    maxWidth: 285,
    letterSpacing: -0.5,
  },

  heroDescription: {
    color: '#d0e1d5',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 11,
    maxWidth: 285,
  },

  heroButton: {
    backgroundColor: COLORS.lime,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 17,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 20,
  },

  heroButtonText: {
    color: COLORS.darkGreen,
    fontSize: 12,
    fontWeight: '800',
  },

  heroCircleOne: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: 'rgba(200,239,131,0.12)',
    right: -80,
    top: 20,
  },

  heroCircleTwo: {
    position: 'absolute',
    width: 110,
    height: 110,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: 'rgba(200,239,131,0.10)',
    right: -45,
    top: 45,
  },

  progressCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 17,
    marginBottom: 28,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  cardTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.ink,
  },

  cardSubtitle: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 4,
  },

  progressIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#e9f4e9',
    alignItems: 'center',
    justifyContent: 'center',
  },

  progressNumbers: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 17,
  },

  progressPercentage: {
    color: COLORS.green,
    fontSize: 25,
    fontWeight: '800',
  },

  progressStatus: {
    color: COLORS.muted,
    fontSize: 11,
  },

  progressTrack: {
    height: 7,
    backgroundColor: '#edf1eb',
    borderRadius: 10,
    overflow: 'hidden',
    marginTop: 9,
  },

  progressFill: {
    width: '0%',
    height: '100%',
    backgroundColor: COLORS.green,
    borderRadius: 10,
  },

  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 18,
  },

  statItem: {
    flex: 1,
    alignItems: 'center',
  },

  statNumber: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.ink,
  },

  statLabel: {
    fontSize: 9,
    color: COLORS.muted,
    marginTop: 4,
    textAlign: 'center',
  },

  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: COLORS.line,
  },

  section: {
    marginBottom: 28,
  },

  sectionHeadingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.ink,
    letterSpacing: -0.3,
  },

  sectionDescription: {
    fontSize: 11,
    color: COLORS.muted,
    marginTop: 5,
  },

  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },

  quickCard: {
    width: '48.3%',
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 15,
    borderWidth: 1,
    borderColor: COLORS.line,
    minHeight: 145,
  },

  quickIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 13,
  },

  quickTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.ink,
  },

  quickSubtitle: {
    fontSize: 10,
    color: COLORS.muted,
    marginTop: 5,
  },

  quickArrow: {
    position: 'absolute',
    right: 13,
    top: 13,
  },

  seeAll: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.green,
  },

  storyCard: {
    backgroundColor: COLORS.white,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: COLORS.line,
    overflow: 'hidden',
  },

  storyArtwork: {
    height: 145,
    backgroundColor: COLORS.darkGreen,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },

  storyArtworkCircle: {
    width: 83,
    height: 83,
    borderRadius: 42,
    backgroundColor: 'rgba(200,239,131,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(200,239,131,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  storyPlay: {
    position: 'absolute',
    right: 18,
    bottom: 16,
    width: 38,
    height: 38,
    borderRadius: 20,
    backgroundColor: COLORS.lime,
    alignItems: 'center',
    justifyContent: 'center',
  },

  storyArtworkLabel: {
    position: 'absolute',
    left: 16,
    top: 16,
    color: COLORS.lime,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },

  storyContent: {
    padding: 16,
  },

  storyTag: {
    alignSelf: 'flex-start',
    backgroundColor: '#eaf4e8',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 6,
  },

  storyTagText: {
    fontSize: 8,
    fontWeight: '800',
    color: COLORS.green,
    letterSpacing: 0.6,
  },

  storyTitle: {
    color: COLORS.ink,
    fontSize: 19,
    fontWeight: '800',
    marginTop: 10,
  },

  storyDescription: {
    color: COLORS.muted,
    fontSize: 11,
    lineHeight: 18,
    marginTop: 7,
  },

  storyFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 19,
    marginTop: 15,
  },

  storyMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  storyMetaText: {
    fontSize: 10,
    color: COLORS.muted,
  },

  lessonCard: {
    backgroundColor: COLORS.white,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },

  lessonIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: '#eaf4e8',
    alignItems: 'center',
    justifyContent: 'center',
  },

  lessonText: {
    flex: 1,
  },

  lessonCategory: {
    color: COLORS.green,
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 0.8,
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

  tipCard: {
    backgroundColor: '#edf4e5',
    borderRadius: 19,
    padding: 18,
    marginBottom: 22,
  },

  tipTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  tipIcon: {
    width: 33,
    height: 33,
    borderRadius: 11,
    backgroundColor: COLORS.lime,
    alignItems: 'center',
    justifyContent: 'center',
  },

  tipLabel: {
    color: COLORS.green,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.9,
  },

  tipTitle: {
    color: COLORS.ink,
    fontSize: 19,
    fontWeight: '800',
    marginTop: 14,
  },

  tipDescription: {
    color: COLORS.muted,
    fontSize: 11,
    lineHeight: 19,
    marginTop: 7,
  },

  tipFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#dce8d3',
    paddingTop: 12,
    marginTop: 14,
  },

  tipFooterText: {
    color: COLORS.darkGreen,
    fontSize: 10,
    fontWeight: '700',
  },

  footerText: {
    color: COLORS.muted,
    fontSize: 8,
    textAlign: 'center',
    letterSpacing: 0.6,
    marginBottom: 12,
  },

  bottomNavigation: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.line,
    paddingTop: 9,
    paddingBottom: 7,
    justifyContent: 'space-around',
  },

  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },

  navIconContainer: {
    width: 42,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },

  navIconActive: {
    backgroundColor: '#e9f4e9',
  },

  navLabel: {
    fontSize: 9,
    color: COLORS.muted,
    fontWeight: '500',
  },

  navLabelActive: {
    color: COLORS.green,
    fontWeight: '800',
  },

  otherTabContainer: {
    flex: 1,
    backgroundColor: COLORS.cream,
    paddingHorizontal: 20,
    paddingTop: 12,
  },

  otherTabHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 35,
  },

  otherTabContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 15,
    paddingBottom: 40,
  },

  otherTabIcon: {
    width: 90,
    height: 90,
    borderRadius: 28,
    backgroundColor: '#e9f4e9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },

  otherTabTitle: {
    color: COLORS.ink,
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
  },

  otherTabDescription: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 10,
    maxWidth: 280,
  },

  comingSoonBadge: {
    backgroundColor: '#e9f4e9',
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 9,
    marginTop: 23,
  },

  comingSoonText: {
    color: COLORS.green,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
  },

  backHomeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    backgroundColor: COLORS.darkGreen,
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 13,
    marginTop: 25,
  },

  backHomeText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '800',
  },

  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 25,
    padding: 12,
  },

  logoutText: {
    color: '#b74747',
    fontSize: 12,
    fontWeight: '700',
  },
});
