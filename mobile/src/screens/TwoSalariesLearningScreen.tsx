
import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import type { Lesson } from './services/learningApi';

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
  paleGreen: '#e9f4e9',
  danger: '#a83b32',
};

const TWO_SALARIES_AUDIO_URL: string | null =
  'http://10.184.235.147/financialapp-api/audio/The-Two-Salaries.mp3';

type Props = {
  lesson: Lesson;
  onBack: () => void;
};

type BudgetCategory = {
  id: string;
  label: string;
  amount: string;
  kind: 'expense' | 'savings';
};

const STAGES = [
  { title: 'Introduction', subtitle: 'Understanding money', icon: 'book-outline' as const },
  { title: 'The story', subtitle: 'Listen to The Two Salaries', icon: 'headset-outline' as const },
  { title: 'Understand', subtitle: 'Learn from the story', icon: 'school-outline' as const },
  { title: 'Apply', subtitle: 'Practise with a budget', icon: 'calculator-outline' as const },
  { title: 'Knowledge check', subtitle: 'Test what you learned', icon: 'help-circle-outline' as const },
  { title: 'Completion', subtitle: 'Your lesson takeaway', icon: 'trophy-outline' as const },
];

const QUESTIONS = [
  {
    question: 'Two people earn the same salary. Why might their financial situations become different?',
    options: [
      'Because one person is always lucky',
      'Because they may make different financial decisions',
      'Because salary does not matter at all',
    ],
    answer: 1,
    explanation: 'Income matters, but spending, saving and planning decisions also affect financial results.',
  },
  {
    question: 'Which of these is the best first step when planning a monthly budget?',
    options: [
      'Know how much money is coming in',
      'Spend before checking your income',
      'Borrow to cover every want',
    ],
    answer: 0,
    explanation: 'A budget starts with understanding your available income.',
  },
  {
    question: 'What does paying yourself first mean?',
    options: [
      'Spend all your salary on yourself',
      'Set aside a planned amount for savings before optional spending',
      'Avoid paying necessary bills',
    ],
    answer: 1,
    explanation: 'Paying yourself first means treating saving as an important planned priority.',
  },
];

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

export default function TwoSalariesLearningScreen({ lesson, onBack }: Props) {
  const player = useAudioPlayer(TWO_SALARIES_AUDIO_URL, { updateInterval: 500 });
  const audioStatus = useAudioPlayerStatus(player);

  const [stage, setStage] = useState(0);
  const [completedStages, setCompletedStages] = useState<number[]>([]);
  const [salary, setSalary] = useState('2000');
  const [salaryMode, setSalaryMode] = useState<'preset' | 'manual'>('preset');
  const [salaryOptionsVisible, setSalaryOptionsVisible] = useState(false);
  const [categories, setCategories] = useState<BudgetCategory[]>([
    { id: 'food', label: 'Food', amount: '800', kind: 'expense' },
    { id: 'transport', label: 'Transport', amount: '500', kind: 'expense' },
    { id: 'bills', label: 'Bills', amount: '300', kind: 'expense' },
    { id: 'savings', label: 'Savings', amount: '400', kind: 'savings' },
  ]);
  const [addCategoryVisible, setAddCategoryVisible] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [categoryError, setCategoryError] = useState('');
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const money = (value: string) => {
    const parsed = Number(value);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  };

  const budget = useMemo(() => {
    const income = money(salary);
    const expenses = categories
      .filter(item => item.kind === 'expense')
      .reduce((sum, item) => sum + money(item.amount), 0);
    const savingsTotal = categories
      .filter(item => item.kind === 'savings')
      .reduce((sum, item) => sum + money(item.amount), 0);
    const total = expenses + savingsTotal;
    return {
      income,
      expenses,
      savings: savingsTotal,
      total,
      remaining: income - total,
      savingsPercent: income > 0 ? Math.round((savingsTotal / income) * 100) : 0,
      expensePercent: income > 0 ? Math.min(100, (expenses / income) * 100) : 0,
    };
  }, [salary, categories]);

  const updateCategoryAmount = (id: string, amount: string) => {
    setCategories(previous =>
      previous.map(item => item.id === id ? { ...item, amount: amount.replace(/[^0-9.]/g, '') } : item),
    );
  };

  const removeCategory = (id: string) => {
    setCategories(previous => previous.filter(item => item.id !== id));
  };

  const addCategory = () => {
    const name = newCategoryName.trim();
    if (!name) {
      setCategoryError('Enter a name for this category.');
      return;
    }
    if (categories.some(item => item.label.toLowerCase() === name.toLowerCase())) {
      setCategoryError('A category with this name already exists.');
      return;
    }
    setCategories(previous => [
      ...previous,
      { id: `custom-${Date.now()}`, label: name, amount: '0', kind: 'expense' },
    ]);
    setNewCategoryName('');
    setCategoryError('');
    setAddCategoryVisible(false);
  };

  const resetBudget = () => {
    setSalary('2000');
    setSalaryMode('preset');
    setSalaryOptionsVisible(false);
    setCategories([
      { id: 'food', label: 'Food', amount: '800', kind: 'expense' },
      { id: 'transport', label: 'Transport', amount: '500', kind: 'expense' },
      { id: 'bills', label: 'Bills', amount: '300', kind: 'expense' },
      { id: 'savings', label: 'Savings', amount: '400', kind: 'savings' },
    ]);
    setAddCategoryVisible(false);
    setNewCategoryName('');
    setCategoryError('');
  };

  const quizScore = QUESTIONS.reduce(
    (score, question, index) => score + (answers[index] === question.answer ? 1 : 0),
    0,
  );

  const markComplete = (stageToComplete: number) => {
    setCompletedStages(previous =>
      previous.includes(stageToComplete) ? previous : [...previous, stageToComplete],
    );
  };

  const continueToNext = () => {
    markComplete(stage);
    if (stage < STAGES.length - 1) {
      setStage(stage + 1);
      setQuizSubmitted(false);
    }
  };

  const goToStage = (index: number) => {
    if (index <= stage || completedStages.includes(index)) {
      setStage(index);
      setQuizSubmitted(false);
    }
  };

  const submitQuiz = () => {
    setQuizSubmitted(true);
    if (quizScore >= 2) {
      markComplete(4);
      markComplete(5);
      setStage(5);
    }
  };

  const progressCount = completedStages.length;
  const progressPercent = Math.round((progressCount / STAGES.length) * 100);
  const duration = audioStatus.duration || 0;
  const currentTime = audioStatus.currentTime || 0;
  const audioReady = Boolean(TWO_SALARIES_AUDIO_URL);
  const storyCanContinue = !audioReady || audioStatus.didJustFinish || completedStages.includes(1);

  const renderStageHeader = () => (
    <View style={styles.stageHeader}>
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Ionicons name="arrow-back" size={21} color={COLORS.ink} />
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={styles.brand}>FINSTORY LEARNING</Text>
          <Text style={styles.topTitle}>{lesson.title === 'Understanding Money' ? 'The Two Salaries' : lesson.title}</Text>
        </View>
        <View style={styles.stageCount}>
          <Text style={styles.stageCountText}>{stage + 1}/{STAGES.length}</Text>
        </View>
      </View>

      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${progressPercent}%` }]} />
      </View>
      <Text style={styles.progressText}>
        {progressCount} of {STAGES.length} stages completed
      </Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.stageStrip}>
        {STAGES.map((item, index) => {
          const isDone = completedStages.includes(index);
          const isCurrent = stage === index;
          const isLocked = index > stage && !isDone;
          return (
            <TouchableOpacity
              key={item.title}
              activeOpacity={0.8}
              disabled={isLocked}
              onPress={() => goToStage(index)}
              style={[styles.stageChip, isCurrent && styles.stageChipActive, isDone && styles.stageChipDone, isLocked && styles.stageChipLocked]}
            >
              <Ionicons
                name={isDone ? 'checkmark-circle' : isLocked ? 'lock-closed-outline' : item.icon}
                size={15}
                color={isCurrent ? COLORS.lime : isDone ? COLORS.green : COLORS.muted}
              />
              <Text style={[styles.stageChipText, isCurrent && styles.stageChipTextActive]}>
                {index + 1}. {item.title}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );

  const renderIntroduction = () => (
    <>
      <View style={styles.hero}>
        <View style={styles.eyebrowPill}>
          <Ionicons name="compass-outline" size={14} color={COLORS.lime} />
          <Text style={styles.eyebrowText}>STAGE 1 · INTRODUCTION</Text>
        </View>
        <Text style={styles.heroTitle}>Understanding Money</Text>
        <Text style={styles.heroDescription}>
          Before we listen to the story, let us understand what money is, why people use it and why the way we manage it matters.
        </Text>
        <View style={styles.heroMeta}>
          <Ionicons name="time-outline" size={15} color="#d0e1d5" />
          <Text style={styles.heroMetaText}>About 5 minutes</Text>
          <View style={styles.metaDot} />
          <Text style={styles.heroMetaText}>Money basics</Text>
        </View>
      </View>

      <View style={styles.contentCard}>
        <Text style={styles.sectionLabel}>WELCOME TO THE LESSON</Text>
        <Text style={styles.sectionTitle}>What is money?</Text>
        <Text style={styles.bodyText}>
          Money is something people commonly accept in exchange for goods and services. It makes it easier for us to buy what we need, pay for services and receive payment for the work we do.
        </Text>
        <Text style={styles.bodyText}>
          Imagine a farmer who has maize and wants fish. The farmer must find a fisher who wants maize and is willing to exchange fish for it. This is called barter: exchanging one good or service directly for another.
        </Text>
        <Text style={styles.bodyText}>
          Barter can be difficult because both people must want what the other person has. It may also be difficult to divide some goods into smaller amounts or keep goods that can spoil. Over time, communities used different items as money, followed by coins, paper notes and today's electronic forms of payment.
        </Text>
        <Text style={styles.bodyText}>
          Today, money can take the form of cash in your pocket, money in a bank account or value held in a mobile money wallet. The form may change, but money still helps people exchange value.
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Ionicons name="bulb-outline" size={21} color={COLORS.green} />
        <View style={{ flex: 1 }}>
          <Text style={styles.infoTitle}>Three important functions of money</Text>
          <Text style={styles.infoBody}>1. Medium of exchange – used to pay for goods and services.</Text>
          <Text style={styles.infoBody}>2. Unit of account – helps us express and compare prices.</Text>
          <Text style={styles.infoBody}>3. Store of value – allows us to keep purchasing power for later, although inflation can reduce what money can buy.</Text>
        </View>
      </View>

      <View style={styles.contentCard}>
        <Text style={styles.sectionTitle}>Money, work and knowledge</Text>
        <Text style={styles.bodyText}>
          People earn money in different ways. They may work for an employer, run a business, provide a service or create something that others find useful. Work creates value, and income is one way people receive a return for the value they provide.
        </Text>
        <Text style={styles.bodyText}>
          Knowledge helps us make better decisions about that income. Two people may receive the same salary but end the month in very different situations because they make different choices about spending, saving and planning.
        </Text>
        <Text style={styles.bodyText}>
          This lesson introduces an important idea: earning money is only one part of managing money. We must also learn how to use it wisely.
        </Text>
        <View style={styles.takeaway}>
          <Text style={styles.takeawayLabel}>KEY IDEA</Text>
          <Text style={styles.takeawayText}>It is not only how much money comes in that matters. What you do with the money also matters.</Text>
        </View>
      </View>
    </>
  );

  const renderStory = () => (
    <>
      <View style={styles.hero}>
        <View style={styles.eyebrowPill}>
          <Ionicons name="headset-outline" size={14} color={COLORS.lime} />
          <Text style={styles.eyebrowText}>STAGE 2 · STORY TIME</Text>
        </View>
        <Text style={styles.heroTitle}>The Two Salaries</Text>
        <Text style={styles.heroDescription}>
          Listen carefully and notice how two people can make different choices with their income.
        </Text>
      </View>

      <View style={styles.audioCard}>
        <View style={styles.audioArtwork}>
          <Ionicons name="musical-notes" size={34} color={COLORS.lime} />
        </View>
        <Text style={styles.audioEyebrow}>FINANCIAL STORY SERIES</Text>
        <Text style={styles.audioTitle}>The Two Salaries</Text>
        <Text style={styles.audioSubtitle}>An audio story about income and financial decisions</Text>

        {audioReady ? (
          <>
            <View style={styles.audioProgressTrack}>
              <View style={[styles.audioProgressFill, { width: `${duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0}%` }]} />
            </View>
            <View style={styles.audioTimeRow}>
              <Text style={styles.audioTime}>{formatTime(currentTime)}</Text>
              <Text style={styles.audioTime}>{formatTime(duration)}</Text>
            </View>
            <View style={styles.audioControls}>
              <TouchableOpacity onPress={() => player.seekTo(Math.max(0, currentTime - 15))} style={styles.skipButton}>
                <Ionicons name="play-back" size={21} color={COLORS.white} />
                <Text style={styles.skipText}>15</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => (audioStatus.playing ? player.pause() : player.play())}
                style={styles.playButton}
              >
                <Ionicons name={audioStatus.playing ? 'pause' : 'play'} size={27} color={COLORS.darkGreen} />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => player.seekTo(Math.min(duration || currentTime + 15, currentTime + 15))} style={styles.skipButton}>
                <Ionicons name="play-forward" size={21} color={COLORS.white} />
                <Text style={styles.skipText}>15</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.speedRow}>
              <Text style={styles.audioHint}>Playback speed</Text>
              {[1, 1.25, 1.5, 2].map(speed => (
                <TouchableOpacity key={speed} onPress={() => { player.playbackRate = speed; }} style={styles.speedChip}>
                  <Text style={styles.speedText}>{speed}×</Text>
                </TouchableOpacity>
              ))}
            </View>
            {audioStatus.didJustFinish && (
              <Text style={styles.audioFinished}>Story finished. You can continue to the lesson.</Text>
            )}
          </>
        ) : (
          <View style={styles.audioUnavailable}>
            <Ionicons name="cloud-download-outline" size={22} color={COLORS.green} />
            <Text style={styles.audioUnavailableTitle}>Your story audio will appear here</Text>
            <Text style={styles.audioUnavailableText}>
              The player is ready. Add the MP3 URL to TWO_SALARIES_AUDIO_URL at the top of this file when the audio is hosted.
            </Text>
          </View>
        )}
      </View>

      <View style={styles.contentCard}>
        <Text style={styles.sectionTitle}>Listen with a purpose</Text>
        <Text style={styles.bodyText}>As you listen, think about these questions:</Text>
        {[
          'What choices do the two people make with the money they receive?',
          'Which expenses are necessary, and which could be reduced?',
          'What role does planning play in their financial situations?',
          'What could each person do differently next month?',
        ].map((item, index) => (
          <View key={item} style={styles.questionPrompt}>
            <Text style={styles.promptNumber}>{index + 1}</Text>
            <Text style={styles.promptText}>{item}</Text>
          </View>
        ))}
      </View>
    </>
  );

  // UPDATED STAGE 3: STORY EXPLANATION
  const renderLearning = () => (
    <>
      <View style={styles.hero}>
        <View style={styles.eyebrowPill}>
          <Ionicons name="school-outline" size={14} color={COLORS.lime} />
          <Text style={styles.eyebrowText}>STAGE 3 · STORY EXPLANATION</Text>
        </View>
        <Text style={styles.heroTitle}>Money Is a Seed</Text>
        <Text style={styles.heroDescription}>
          Let's go deeper into the story. Understand the decisions Kwame and Evans made, and discover the principle that can change how you see money.
        </Text>
      </View>

      {/* CENTRAL PRINCIPLE */}
      <View style={styles.seedMainCard}>
        <View style={styles.seedMainIcon}>
          <Ionicons name="leaf" size={34} color={COLORS.darkGreen} />
        </View>
        <Text style={styles.seedMainEyebrow}>THE BIG IDEA</Text>
        <Text style={styles.seedMainTitle}>MONEY IS A SEED.</Text>
        <Text style={styles.seedMainText}>
          Don't eat everything you harvest. Preserve something that can help you produce again.
        </Text>
      </View>

      {/* SECTION 1 */}
      <View style={styles.storyExplanationCard}>
        <View style={styles.storySectionHeading}>
          <View style={styles.storySectionNumber}>
            <Text style={styles.storySectionNumberText}>01</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.storySectionEyebrow}>UNDERSTANDING MONEY</Text>
            <Text style={styles.storySectionTitle}>Money is a fruit. Money is a seed.</Text>
          </View>
        </View>

        <Text style={styles.storySpokenText}>
          Think about this for a moment...
        </Text>
        <Text style={styles.storySpokenText}>
          Before money came into your hands...
        </Text>
        <Text style={styles.storySpokenText}>
          You did something.
        </Text>
        <Text style={styles.storySpokenText}>
          You worked. You provided a service. You produced something of value.
        </Text>
        <Text style={styles.storySpokenText}>
          And as a result...
        </Text>
        <Text style={styles.storySpokenText}>
          Money came to you.
        </Text>

        <View style={styles.moneyCycle}>
          <View style={styles.moneyCycleItem}>
            <Ionicons name="construct-outline" size={23} color={COLORS.green} />
            <Text style={styles.moneyCycleTitle}>WORK</Text>
            <Text style={styles.moneyCycleText}>You produce value.</Text>
          </View>
          <Ionicons name="arrow-forward" size={18} color={COLORS.green} />
          <View style={styles.moneyCycleItem}>
            <Ionicons name="cash-outline" size={23} color={COLORS.green} />
            <Text style={styles.moneyCycleTitle}>MONEY</Text>
            <Text style={styles.moneyCycleText}>You receive a reward.</Text>
          </View>
        </View>

        <Text style={styles.storySpokenText}>
          So money is a fruit. It is the result of something you have already done.
        </Text>
        <Text style={styles.storySpokenText}>
          But listen...
        </Text>
        <Text style={styles.storySpokenText}>
          Inside every fruit, there is a seed. And that seed has the potential to produce another harvest.
        </Text>
        <Text style={styles.storySpokenText}>
          That is how you should also understand money.
        </Text>
        <Text style={styles.storySpokenText}>
          Money is not only something you receive to spend. It is also something you can preserve, plant and use to create future value.
        </Text>

        <View style={styles.storyHighlight}>
          <Ionicons name="leaf-outline" size={22} color={COLORS.green} />
          <View style={{ flex: 1 }}>
            <Text style={styles.storyHighlightTitle}>REMEMBER THIS</Text>
            <Text style={styles.storyHighlightText}>
              Money is the fruit of yesterday's work and a seed for tomorrow's opportunities.
            </Text>
          </View>
        </View>
      </View>

      {/* SECTION 2 */}
      <View style={styles.storyExplanationCard}>
        <View style={styles.storySectionHeading}>
          <View style={styles.storySectionNumber}>
            <Text style={styles.storySectionNumberText}>02</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.storySectionEyebrow}>THE FARMER'S LESSON</Text>
            <Text style={styles.storySectionTitle}>The farmer who eats all his seeds</Text>
          </View>
        </View>

        <View style={styles.farmerIllustration}>
          <Ionicons name="leaf" size={43} color={COLORS.green} />
          <Ionicons name="arrow-down" size={20} color={COLORS.muted} />
          <Ionicons name="nutrition-outline" size={43} color={COLORS.gold} />
          <Ionicons name="arrow-down" size={20} color={COLORS.muted} />
          <Ionicons name="leaf-outline" size={43} color={COLORS.green} />
        </View>

        <Text style={styles.storySpokenText}>
          Imagine a farmer who has just harvested his crops.
        </Text>
        <Text style={styles.storySpokenText}>
          He takes everything he has harvested and eats all of it.
        </Text>
        <Text style={styles.storySpokenText}>
          He keeps nothing for planting.
        </Text>
        <Text style={styles.storySpokenText}>
          What happens when the next planting season comes?
        </Text>
        <Text style={styles.storySpokenText}>
          He has nothing to sow.
        </Text>
        <Text style={styles.storySpokenText}>
          And if he does not plant, he cannot expect another harvest from that land.
        </Text>
        <Text style={styles.storySpokenText}>
          This is why a wise farmer does not consume everything he harvests. He preserves some of the seeds so that he can plant again.
        </Text>
        <Text style={styles.storySpokenText}>
          The same principle applies to money.
        </Text>
        <Text style={styles.storySpokenText}>
          When money comes into your hands, you should not consume everything. Set aside something that can help you prepare for tomorrow.
        </Text>

        <View style={styles.seedComparison}>
          <View style={styles.seedComparisonItem}>
            <Ionicons name="fast-food-outline" size={27} color={COLORS.danger} />
            <Text style={styles.seedComparisonTitle}>EAT EVERYTHING</Text>
            <Text style={styles.seedComparisonText}>
              Nothing remains to plant. The next harvest becomes difficult.
            </Text>
          </View>
          <View style={styles.seedComparisonDivider} />
          <View style={styles.seedComparisonItem}>
            <Ionicons name="leaf-outline" size={27} color={COLORS.green} />
            <Text style={styles.seedComparisonTitle}>SAVE SOME SEEDS</Text>
            <Text style={styles.seedComparisonText}>
              Preserve something today so you can produce again tomorrow.
            </Text>
          </View>
        </View>

        <View style={styles.storyHighlight}>
          <Ionicons name="alert-circle-outline" size={22} color={COLORS.green} />
          <View style={{ flex: 1 }}>
            <Text style={styles.storyHighlightTitle}>THE PRINCIPLE</Text>
            <Text style={styles.storyHighlightText}>
              Don't consume what you need to produce again.
            </Text>
          </View>
        </View>
      </View>

      {/* SECTION 3 */}
      <View style={styles.storyExplanationCard}>
        <View style={styles.storySectionHeading}>
          <View style={styles.storySectionNumber}>
            <Text style={styles.storySectionNumberText}>03</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.storySectionEyebrow}>THE TWO FRIENDS</Text>
            <Text style={styles.storySectionTitle}>Same salary. Different decisions.</Text>
          </View>
        </View>

        <Text style={styles.storySpokenText}>
          Now, let's return to the two friends in our story.
        </Text>
        <Text style={styles.storySpokenText}>
          Kwame and Evans worked in the same company. They held the same position and received the same salary.
        </Text>
        <Text style={styles.storySpokenText}>
          But they did not make the same decisions.
        </Text>

        <View style={styles.friendComparison}>
          <View style={styles.friendCard}>
            <View style={styles.friendIconKwame}>
              <Ionicons name="person" size={29} color={COLORS.danger} />
            </View>
            <Text style={styles.friendName}>KWAME</Text>
            <Text style={styles.friendDescription}>Consumed his salary.</Text>
            <View style={styles.friendDivider} />
            {[
              'Paid his bills',
              'Bought a new phone',
              'Bought new clothes',
              'Went out with friends',
              'Waited for payday again',
            ].map(item => (
              <View key={item} style={styles.friendPoint}>
                <Ionicons name="close-circle" size={13} color={COLORS.danger} />
                <Text style={styles.friendPointText}>{item}</Text>
              </View>
            ))}
            <Text style={styles.friendOutcome}>Nothing set aside for future growth.</Text>
          </View>

          <View style={styles.friendCard}>
            <View style={styles.friendIconEvans}>
              <Ionicons name="person" size={29} color={COLORS.green} />
            </View>
            <Text style={styles.friendName}>EVANS</Text>
            <Text style={styles.friendDescription}>Preserved part of his salary.</Text>
            <View style={styles.friendDivider} />
            {[
              'Saved before spending',
              'Learned a new skill',
              'Started a small business',
              'Built another income source',
              'Continued saving',
            ].map(item => (
              <View key={item} style={styles.friendPoint}>
                <Ionicons name="checkmark-circle" size={13} color={COLORS.green} />
                <Text style={styles.friendPointText}>{item}</Text>
              </View>
            ))}
            <Text style={styles.friendOutcome}>Created more opportunities over time.</Text>
          </View>
        </View>

        <Text style={styles.storySpokenText}>
          Kwame enjoyed his money for a few days. Then it disappeared. He began counting the days until the next salary.
        </Text>
        <Text style={styles.storySpokenText}>
          Evans made a different choice. Before spending anything, he saved a small portion. He also learned a new skill and started a tiny side business.
        </Text>
        <Text style={styles.storySpokenText}>
          Five years later, his salary was no longer his only source of income.
        </Text>

        <View style={styles.storyHighlight}>
          <Ionicons name="git-compare-outline" size={22} color={COLORS.green} />
          <View style={{ flex: 1 }}>
            <Text style={styles.storyHighlightTitle}>THE DIFFERENCE</Text>
            <Text style={styles.storyHighlightText}>
              It was not a bigger paycheck. It was a different mindset and a different set of financial decisions.
            </Text>
          </View>
        </View>
      </View>

      {/* SECTION 4 */}
      <View style={styles.storyExplanationCard}>
        <View style={styles.storySectionHeading}>
          <View style={styles.storySectionNumber}>
            <Text style={styles.storySectionNumberText}>04</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.storySectionEyebrow}>THE SAVING PRINCIPLE</Text>
            <Text style={styles.storySectionTitle}>Save before expenses</Text>
          </View>
        </View>

        <Text style={styles.storySpokenText}>
          What was the first important habit Evans developed?
        </Text>
        <Text style={styles.storySpokenText}>
          He learned to save before expenses.
        </Text>
        <Text style={styles.storySpokenText}>
          He did not wait until the end of the month to see whether something would remain.
        </Text>
        <Text style={styles.storySpokenText}>
          He made saving part of his plan from the beginning.
        </Text>
        <Text style={styles.storySpokenText}>
          This is a discipline. It means deciding that a portion of your income has a future purpose before optional spending takes over.
        </Text>

        <View style={styles.saveFirstVisual}>
          <View style={styles.saveFirstStep}>
            <View style={styles.saveFirstIcon}>
              <Ionicons name="cash-outline" size={23} color={COLORS.green} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.saveFirstTitle}>1. Receive your income</Text>
              <Text style={styles.saveFirstText}>Know what has come into your hands.</Text>
            </View>
          </View>
          <Ionicons name="arrow-down" size={19} color={COLORS.green} />
          <View style={[styles.saveFirstStep, styles.saveFirstStepActive]}>
            <View style={styles.saveFirstIcon}>
              <Ionicons name="leaf-outline" size={23} color={COLORS.green} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.saveFirstTitle}>2. Set aside your savings</Text>
              <Text style={styles.saveFirstText}>Preserve a realistic amount for future needs and opportunities.</Text>
            </View>
          </View>
          <Ionicons name="arrow-down" size={19} color={COLORS.green} />
          <View style={styles.saveFirstStep}>
            <View style={styles.saveFirstIcon}>
              <Ionicons name="receipt-outline" size={23} color={COLORS.green} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.saveFirstTitle}>3. Plan your expenses</Text>
              <Text style={styles.saveFirstText}>Use the remaining income to manage your responsibilities.</Text>
            </View>
          </View>
        </View>

        <Text style={styles.storySpokenText}>
          This does not mean ignoring food, rent, bills or other important responsibilities. It means making a realistic plan and treating saving as one of your priorities.
        </Text>
        <Text style={styles.storySpokenText}>
          Even when the amount is small, consistency can help you build the discipline.
        </Text>

        <View style={styles.storyHighlight}>
          <Ionicons name="wallet-outline" size={22} color={COLORS.green} />
          <View style={{ flex: 1 }}>
            <Text style={styles.storyHighlightTitle}>REMEMBER</Text>
            <Text style={styles.storyHighlightText}>
              Don't wait to see what remains. Decide what you can reasonably save first.
            </Text>
          </View>
        </View>
      </View>

      {/* SECTION 5 */}
      <View style={styles.storyExplanationCard}>
        <View style={styles.storySectionHeading}>
          <View style={styles.storySectionNumber}>
            <Text style={styles.storySectionNumberText}>05</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.storySectionEyebrow}>GROWING YOUR INCOME</Text>
            <Text style={styles.storySectionTitle}>Create another source of income</Text>
          </View>
        </View>

        <Text style={styles.storySpokenText}>
          Now, there is another important part of Evans' story.
        </Text>
        <Text style={styles.storySpokenText}>
          He did not only save. He learned a new skill and started a small business.
        </Text>
        <Text style={styles.storySpokenText}>
          Why is this important?
        </Text>
        <Text style={styles.storySpokenText}>
          Because sometimes your income may genuinely be too small to meet your responsibilities and save comfortably.
        </Text>
        <Text style={styles.storySpokenText}>
          When that happens, complaining alone will not create a new source of income.
        </Text>
        <Text style={styles.storySpokenText}>
          You may need to develop a skill, provide another service, start a small business or find another honest way to create value.
        </Text>
        <Text style={styles.storySpokenText}>
          Remember what we said earlier: money is a result of value produced.
        </Text>
        <Text style={styles.storySpokenText}>
          When you learn to create more value, you can create more opportunities to earn.
        </Text>

        <View style={styles.incomeGrowthCard}>
          <View style={styles.incomeGrowthItem}>
            <Ionicons name="school-outline" size={24} color={COLORS.green} />
            <Text style={styles.incomeGrowthTitle}>LEARN</Text>
            <Text style={styles.incomeGrowthText}>Develop useful knowledge and skills.</Text>
          </View>
          <Ionicons name="arrow-forward" size={17} color={COLORS.green} />
          <View style={styles.incomeGrowthItem}>
            <Ionicons name="briefcase-outline" size={24} color={COLORS.green} />
            <Text style={styles.incomeGrowthTitle}>CREATE VALUE</Text>
            <Text style={styles.incomeGrowthText}>Use your skills to solve problems.</Text>
          </View>
          <Ionicons name="arrow-forward" size={17} color={COLORS.green} />
          <View style={styles.incomeGrowthItem}>
            <Ionicons name="trending-up-outline" size={24} color={COLORS.green} />
            <Text style={styles.incomeGrowthTitle}>EARN</Text>
            <Text style={styles.incomeGrowthText}>Build another income opportunity.</Text>
          </View>
        </View>

        <Text style={styles.storySpokenText}>
          Evans' progress took time. It did not happen overnight. He kept learning, saving and building.
        </Text>

        <View style={styles.storyHighlight}>
          <Ionicons name="trending-up-outline" size={22} color={COLORS.green} />
          <View style={{ flex: 1 }}>
            <Text style={styles.storyHighlightTitle}>THE LESSON</Text>
            <Text style={styles.storyHighlightText}>
              If your income is not enough, work towards increasing your ability to produce value and earn more.
            </Text>
          </View>
        </View>
      </View>

      {/* SECTION 6 */}
      <View style={styles.storyExplanationCard}>
        <View style={styles.storySectionHeading}>
          <View style={styles.storySectionNumber}>
            <Text style={styles.storySectionNumberText}>06</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.storySectionEyebrow}>YOUR FINANCIAL FUTURE</Text>
            <Text style={styles.storySectionTitle}>The harvest depends on what you plant</Text>
          </View>
        </View>

        <Text style={styles.storySpokenText}>
          Let's bring everything together.
        </Text>
        <Text style={styles.storySpokenText}>
          A farmer who refuses to plant should not expect a harvest from the seeds he never sowed.
        </Text>
        <Text style={styles.storySpokenText}>
          In the same way, if you consume every cedi that comes into your hands, you may leave yourself with nothing to prepare for tomorrow.
        </Text>
        <Text style={styles.storySpokenText}>
          Life will always bring responsibilities. There will always be things to buy, bills to pay and things you want to enjoy.
        </Text>
        <Text style={styles.storySpokenText}>
          But your future also needs attention.
        </Text>
        <Text style={styles.storySpokenText}>
          You need to preserve something for emergencies, opportunities, education, investment and the things you want to build.
        </Text>
        <Text style={styles.storySpokenText}>
          And when your income is small, start with what is realistic. Keep developing yourself and working towards more opportunities.
        </Text>

        <View style={styles.harvestCard}>
          <Ionicons name="sunny-outline" size={36} color={COLORS.gold} />
          <Text style={styles.harvestTitle}>YOUR FUTURE HARVEST</Text>
          <Text style={styles.harvestText}>
            What you preserve and plant today can help create opportunities for tomorrow.
          </Text>
        </View>

        <View style={styles.storyFinalTakeaway}>
          <Text style={styles.storyFinalEyebrow}>THE TWO SALARIES · FINAL LESSON</Text>
          <Text style={styles.storyFinalTitle}>MONEY IS A SEED.</Text>
          <Text style={styles.storyFinalText}>
            Don't eat everything you harvest.
          </Text>
          <Text style={styles.storyFinalText}>
            Don't consume what you need to produce again.
          </Text>
          <Text style={styles.storyFinalText}>
            Save before expenses. Develop your skills. Create more value.
          </Text>
          <View style={styles.storyFinalDivider} />
          <Text style={styles.storyFinalClosing}>
            Your financial future begins with what you do with the money in your hands today.
          </Text>
        </View>
      </View>

      {/* REFLECTION */}
      <View style={styles.reflectionCard}>
        <View style={styles.reflectionIcon}>
          <Ionicons name="bulb-outline" size={24} color={COLORS.darkGreen} />
        </View>
        <Text style={styles.reflectionEyebrow}>TAKE A MOMENT TO REFLECT</Text>
        <Text style={styles.reflectionTitle}>
          Are you eating all your seeds?
        </Text>
        <Text style={styles.reflectionText}>
          Think about the money that comes into your hands every month.
        </Text>
        <Text style={styles.reflectionQuestion}>
          Are you preserving something for your future, or are you consuming everything and waiting for the next payday?
        </Text>
        <Text style={styles.reflectionText}>
          There is no need to compare your situation with another person's. Start by honestly examining your own decisions.
        </Text>
      </View>
    </>
  );

  const renderSimulation = () => (
    <>
      <View style={styles.hero}>
        <View style={styles.eyebrowPill}>
          <Ionicons name="calculator-outline" size={14} color={COLORS.lime} />
          <Text style={styles.eyebrowText}>STAGE 4 · APPLY</Text>
        </View>
        <Text style={styles.heroTitle}>Give every cedi a purpose</Text>
        <Text style={styles.heroDescription}>
          Build a monthly plan using your own income. Adjust the amounts, add categories and see how your decisions affect your money.
        </Text>
        <View style={styles.simHeroMeta}>
          <Ionicons name="options-outline" size={15} color={COLORS.lime} />
          <Text style={styles.simHeroMetaText}>Interactive monthly budget planner</Text>
        </View>
      </View>

      <View style={styles.simulationCard}>
        <View style={styles.simSectionHeading}>
          <View style={styles.simSectionIcon}>
            <Ionicons name="wallet-outline" size={19} color={COLORS.green} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.simSectionTitle}>Your monthly income</Text>
            <Text style={styles.simSectionSubtitle}>Use your take-home income after deductions.</Text>
          </View>
        </View>

        <View style={styles.incomeModeSwitch}>
          <TouchableOpacity
            onPress={() => { setSalaryMode('preset'); setSalaryOptionsVisible(true); }}
            style={[styles.incomeModeButton, salaryMode === 'preset' && styles.incomeModeButtonActive]}
          >
            <Text style={[styles.incomeModeText, salaryMode === 'preset' && styles.incomeModeTextActive]}>Choose amount</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => { setSalaryMode('manual'); setSalaryOptionsVisible(false); }}
            style={[styles.incomeModeButton, salaryMode === 'manual' && styles.incomeModeButtonActive]}
          >
            <Text style={[styles.incomeModeText, salaryMode === 'manual' && styles.incomeModeTextActive]}>Enter manually</Text>
          </TouchableOpacity>
        </View>

        {salaryMode === 'preset' ? (
          <>
            <TouchableOpacity
              style={styles.salaryDropdown}
              onPress={() => setSalaryOptionsVisible(previous => !previous)}
            >
              <View style={styles.salaryDropdownLeft}>
                <Text style={styles.salaryDropdownCurrency}>GH₵</Text>
                <Text style={styles.salaryDropdownValue}>{money(salary).toLocaleString('en-GH')}</Text>
              </View>
              <Ionicons name={salaryOptionsVisible ? 'chevron-up' : 'chevron-down'} size={19} color={COLORS.green} />
            </TouchableOpacity>
            {salaryOptionsVisible && (
              <View style={styles.salaryOptionsContainer}>
                <Text style={styles.salaryOptionsHeading}>SELECT MONTHLY INCOME</Text>
                <View style={styles.salaryOptionsGrid}>
                  {['500', '800', '1000', '1500', '2000', '2500', '3000', '4000', '5000', '7500', '10000', '15000', '20000', '30000'].map(amount => (
                    <TouchableOpacity
                      key={amount}
                      onPress={() => { setSalary(amount); setSalaryOptionsVisible(false); }}
                      style={[styles.salaryOption, salary === amount && styles.salaryOptionActive]}
                    >
                      <Text style={[styles.salaryOptionText, salary === amount && styles.salaryOptionTextActive]}>
                        {Number(amount).toLocaleString('en-GH')}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
                <Text style={styles.salaryOptionsHint}>Amounts are examples. Choose manual entry for any other income.</Text>
              </View>
            )}
          </>
        ) : (
          <View style={styles.manualSalaryWrap}>
            <Text style={styles.currencyPrefix}>GH₵</Text>
            <TextInput
              value={salary}
              onChangeText={value => setSalary(value.replace(/[^0-9.]/g, ''))}
              keyboardType="decimal-pad"
              style={styles.manualSalaryInput}
              placeholder="Enter your monthly income"
              placeholderTextColor={COLORS.muted}
            />
          </View>
        )}

        <View style={styles.simDivider} />

        <View style={styles.categoryHeadingRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.simSectionTitle}>Plan where the money goes</Text>
            <Text style={styles.simSectionSubtitle}>Add an amount for each expense and your savings.</Text>
          </View>
          <View style={styles.categoryCountBadge}>
            <Text style={styles.categoryCountText}>{categories.length} items</Text>
          </View>
        </View>

        {categories.map(item => (
          <View key={item.id} style={styles.categoryBudgetCard}>
            <View style={styles.categoryTopRow}>
              <View style={styles.categoryIdentity}>
                <View style={[styles.categoryIcon, item.kind === 'savings' && styles.savingsCategoryIcon]}>
                  <Ionicons
                    name={item.kind === 'savings' ? 'leaf-outline' : item.id === 'food' ? 'restaurant-outline' : item.id === 'transport' ? 'bus-outline' : item.id === 'bills' ? 'receipt-outline' : 'wallet-outline'}
                    size={18}
                    color={item.kind === 'savings' ? COLORS.green : COLORS.darkGreen}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.categoryName}>{item.label}</Text>
                  <Text style={styles.categoryType}>{item.kind === 'savings' ? 'Future / savings' : 'Planned expense'}</Text>
                </View>
              </View>
              {item.id !== 'savings' && (
                <TouchableOpacity onPress={() => removeCategory(item.id)} style={styles.removeCategoryButton}>
                  <Ionicons name="trash-outline" size={16} color={COLORS.danger} />
                </TouchableOpacity>
              )}
            </View>
            <View style={styles.categoryAmountInput}>
              <Text style={styles.currencyPrefix}>GH₵</Text>
              <TextInput
                value={item.amount}
                onChangeText={value => updateCategoryAmount(item.id, value)}
                keyboardType="decimal-pad"
                style={styles.categoryAmountTextInput}
                placeholder="0"
                placeholderTextColor={COLORS.muted}
              />
            </View>
          </View>
        ))}

        <TouchableOpacity
          style={styles.addCategoryButton}
          onPress={() => { setAddCategoryVisible(previous => !previous); setCategoryError(''); }}
        >
          <View style={styles.addCategoryIcon}>
            <Ionicons name={addCategoryVisible ? 'close' : 'add'} size={20} color={COLORS.green} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.addCategoryButtonTitle}>{addCategoryVisible ? 'Close category form' : 'Add another category'}</Text>
            <Text style={styles.addCategoryButtonSubtitle}>For example: rent, school fees or health.</Text>
          </View>
          <Ionicons name={addCategoryVisible ? 'chevron-up' : 'chevron-down'} size={17} color={COLORS.green} />
        </TouchableOpacity>

        {addCategoryVisible && (
          <View style={styles.addCategoryPanel}>
            <Text style={styles.addCategoryTitle}>New expense category</Text>
            <Text style={styles.addCategoryDescription}>Give this expense a name. You can enter its amount after adding it.</Text>
            <TextInput
              value={newCategoryName}
              onChangeText={value => { setNewCategoryName(value); setCategoryError(''); }}
              style={styles.newCategoryInput}
              placeholder="e.g. Rent"
              placeholderTextColor={COLORS.muted}
              maxLength={30}
            />
            {!!categoryError && <Text style={styles.categoryError}>{categoryError}</Text>}
            <View style={styles.addCategoryActions}>
              <TouchableOpacity
                onPress={() => { setAddCategoryVisible(false); setNewCategoryName(''); setCategoryError(''); }}
                style={styles.cancelCategoryButton}
              >
                <Text style={styles.cancelCategoryText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={addCategory} style={styles.confirmCategoryButton}>
                <Text style={styles.confirmCategoryText}>Add category</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        <View style={styles.simDivider} />

        <View style={styles.budgetSummaryHeader}>
          <Text style={styles.simSectionTitle}>Your budget summary</Text>
          <Text style={styles.simSectionSubtitle}>A live view of your monthly plan.</Text>
        </View>

        <View style={styles.summaryLine}>
          <Text style={styles.summaryLabel}>Monthly income</Text>
          <Text style={styles.summaryValue}>GH₵{budget.income.toLocaleString('en-GH')}</Text>
        </View>
        <View style={styles.summaryLine}>
          <Text style={styles.summaryLabel}>Planned expenses</Text>
          <Text style={styles.summaryValue}>GH₵{budget.expenses.toLocaleString('en-GH')}</Text>
        </View>
        <View style={styles.summaryLine}>
          <Text style={styles.summaryLabel}>Savings planned</Text>
          <Text style={styles.summaryValue}>GH₵{budget.savings.toLocaleString('en-GH')}</Text>
        </View>
        <View style={styles.summaryLine}>
          <Text style={styles.summaryLabel}>Total assigned</Text>
          <Text style={styles.summaryValue}>GH₵{budget.total.toLocaleString('en-GH')}</Text>
        </View>

        <View style={[styles.remainingBox, budget.remaining < 0 && styles.remainingBoxDanger]}>
          <Text style={styles.remainingLabel}>{budget.remaining >= 0 ? 'MONEY NOT YET ASSIGNED' : 'OVER BUDGET'}</Text>
          <Text style={[styles.remainingValue, budget.remaining < 0 && { color: COLORS.danger }]}>
            GH₵{Math.abs(budget.remaining).toLocaleString('en-GH')}
          </Text>
          <Text style={styles.remainingHint}>
            {budget.remaining > 0
              ? 'You still have money without a purpose. Decide whether it should support a need, savings or another goal.'
              : budget.remaining === 0
                ? 'Every cedi has been assigned. Check that your plan is realistic and that your essential needs are covered.'
                : 'Your plan is higher than your income. Review the amounts and reduce expenses or savings to fit your income.'}
          </Text>
        </View>

        <View style={styles.allocationSection}>
          <View style={styles.allocationHeading}>
            <Text style={styles.allocationTitle}>Income allocation</Text>
            <Text style={styles.allocationPercentage}>{budget.income > 0 ? `${Math.round((budget.total / budget.income) * 100)}% assigned` : 'Add income'}</Text>
          </View>
          <View style={styles.allocationTrack}>
            <View style={[styles.allocationExpenseFill, { width: `${Math.min(100, budget.expensePercent)}%` }]} />
            <View style={[styles.allocationSavingsFill, { width: `${Math.min(100, budget.savingsPercent)}%` }]} />
          </View>
          <View style={styles.allocationLegend}>
            <View style={styles.allocationLegendItem}>
              <View style={styles.expenseLegendDot} />
              <Text style={styles.allocationLegendText}>Expenses</Text>
            </View>
            <View style={styles.allocationLegendItem}>
              <View style={styles.savingsLegendDot} />
              <Text style={styles.allocationLegendText}>Savings</Text>
            </View>
          </View>
        </View>

        <View style={styles.savingsPercentageCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.savingsPercentageTitle}>Savings rate</Text>
            <Text style={styles.savingsPercentageSubtitle}>The share of income you plan to save.</Text>
          </View>
          <Text style={styles.savingsPercentageValue}>{budget.savingsPercent}%</Text>
        </View>

        <View style={styles.simulationInsightCard}>
          <Ionicons name="bulb-outline" size={20} color={COLORS.green} />
          <View style={{ flex: 1 }}>
            <Text style={styles.simulationInsightTitle}>
              {budget.remaining < 0 ? 'Your budget needs attention' : budget.savings > 0 ? 'You have made room for your future' : 'Give your future a place in the plan'}
            </Text>
            <Text style={styles.simulationInsightText}>
              {budget.remaining < 0
                ? 'Your planned allocations exceed your income. Adjust the figures until the plan is affordable.'
                : budget.savings > 0
                  ? `You have planned GH₵${budget.savings.toLocaleString('en-GH')} for savings. Make sure this amount is realistic after essential responsibilities.`
                  : 'Your current plan has no savings allocation. If possible, set aside an amount that you can maintain consistently.'}
            </Text>
          </View>
        </View>

        <TouchableOpacity onPress={resetBudget} style={styles.resetBudgetButton}>
          <Ionicons name="refresh-outline" size={16} color={COLORS.green} />
          <Text style={styles.resetBudgetText}>Reset budget to example</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.infoCard}>
        <Ionicons name="information-circle-outline" size={21} color={COLORS.green} />
        <View style={{ flex: 1 }}>
          <Text style={styles.infoTitle}>There is no single perfect budget</Text>
          <Text style={styles.infoBody}>
            Your needs and responsibilities may differ from another person's. The important thing is to make a realistic plan, cover essential commitments and include saving where possible. This is a practice simulator; your entries are not saved to your account.
          </Text>
        </View>
      </View>
    </>
  );
  const renderQuiz = () => (
    <>
      <View style={styles.hero}>
        <View style={styles.eyebrowPill}>
          <Ionicons name="help-circle-outline" size={14} color={COLORS.lime} />
          <Text style={styles.eyebrowText}>STAGE 5 · KNOWLEDGE CHECK</Text>
        </View>
        <Text style={styles.heroTitle}>Test your understanding</Text>
        <Text style={styles.heroDescription}>
          Answer these questions based on the introduction, story and lesson.
        </Text>
      </View>

      {QUESTIONS.map((question, index) => (
        <View key={question.question} style={styles.quizCard}>
          <Text style={styles.quizNumber}>QUESTION {index + 1} OF {QUESTIONS.length}</Text>
          <Text style={styles.quizQuestion}>{question.question}</Text>
          {question.options.map((option, optionIndex) => {
            const selected = answers[index] === optionIndex;
            const correct = quizSubmitted && optionIndex === question.answer;
            const incorrect = quizSubmitted && selected && optionIndex !== question.answer;
            return (
              <TouchableOpacity
                key={option}
                disabled={quizSubmitted}
                onPress={() => setAnswers(previous => ({ ...previous, [index]: optionIndex }))}
                style={[
                  styles.answerOption,
                  selected && styles.answerOptionSelected,
                  correct && styles.answerOptionCorrect,
                  incorrect && styles.answerOptionWrong,
                ]}
              >
                <View style={[styles.answerRadio, selected && styles.answerRadioSelected]}>
                  {selected && <View style={styles.answerRadioDot} />}
                </View>
                <Text style={styles.answerText}>{option}</Text>
              </TouchableOpacity>
            );
          })}
          {quizSubmitted && (
            <Text style={styles.explanationText}>{question.explanation}</Text>
          )}
        </View>
      ))}

      {quizSubmitted && (
        <View style={styles.scoreCard}>
          <Text style={styles.scoreTitle}>Your score: {quizScore}/{QUESTIONS.length}</Text>
          <Text style={styles.scoreText}>
            {quizScore >= 2
              ? 'Well done. You have demonstrated a good understanding of the key ideas.'
              : 'Review the explanations and try again. You need at least 2 correct answers to complete this check.'}
          </Text>
        </View>
      )}

      <TouchableOpacity
        style={[styles.primaryButton, Object.keys(answers).length !== QUESTIONS.length && styles.buttonDisabled]}
        disabled={Object.keys(answers).length !== QUESTIONS.length}
        onPress={submitQuiz}
      >
        <Text style={styles.primaryButtonText}>{quizSubmitted ? 'Check again' : 'Submit answers'}</Text>
        <Ionicons name="arrow-forward" size={18} color={COLORS.darkGreen} />
      </TouchableOpacity>
      {quizSubmitted && quizScore < 2 && (
        <TouchableOpacity onPress={() => { setAnswers({}); setQuizSubmitted(false); }} style={styles.retryQuizButton}>
          <Text style={styles.retryQuizText}>Try the quiz again</Text>
        </TouchableOpacity>
      )}
    </>
  );

  const renderCompletion = () => (
    <>
      <View style={styles.completionHero}>
        <View style={styles.completionIcon}>
          <Ionicons name="trophy" size={42} color={COLORS.darkGreen} />
        </View>
        <Text style={styles.completionEyebrow}>LESSON COMPLETED</Text>
        <Text style={styles.completionTitle}>You have completed Understanding Money.</Text>
        <Text style={styles.completionDescription}>
          You have explored what money is, listened to a financial story, learned practical money principles and tested your understanding.
        </Text>
      </View>

      <View style={styles.contentCard}>
        <Text style={styles.sectionTitle}>Your key takeaways</Text>
        {[
          'Money makes it easier to exchange goods and services.',
          'Income is important, but financial decisions also shape your results.',
          'Separate needs from wants when planning your spending.',
          'A budget gives your income a clear purpose.',
          'Saving is a habit that helps prepare for future needs.',
        ].map((item, index) => (
          <View key={item} style={styles.takeawayRow}>
            <View style={styles.takeawayNumber}><Text style={styles.takeawayNumberText}>{index + 1}</Text></View>
            <Text style={styles.takeawayRowText}>{item}</Text>
          </View>
        ))}
      </View>

      <View style={styles.nextLessonCard}>
        <Text style={styles.nextLessonEyebrow}>WHAT'S NEXT?</Text>
        <Text style={styles.nextLessonTitle}>Continue building your financial knowledge</Text>
        <Text style={styles.nextLessonText}>
          Return to the programme to explore the next lesson in your learning path.
        </Text>
        <TouchableOpacity style={styles.primaryButton} onPress={onBack}>
          <Text style={styles.primaryButtonText}>Back to programme</Text>
          <Ionicons name="arrow-forward" size={18} color={COLORS.darkGreen} />
        </TouchableOpacity>
      </View>
    </>
  );

  const renderCurrentStage = () => {
    switch (stage) {
      case 0: return renderIntroduction();
      case 1: return renderStory();
      case 2: return renderLearning();
      case 3: return renderSimulation();
      case 4: return renderQuiz();
      default: return renderCompletion();
    }
  };

  return (
    <View style={styles.container}>
      {renderStageHeader()}
      <ScrollView
        key={stage}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {renderCurrentStage()}

        {stage !== 5 && stage !== 4 && (
          <TouchableOpacity
            style={[styles.primaryButton, stage === 1 && !storyCanContinue && styles.buttonDisabled]}
            onPress={continueToNext}
            disabled={stage === 1 && !storyCanContinue}
          >
            <Text style={styles.primaryButtonText}>
              {stage === 1 && !audioReady ? 'Continue to the lesson' : 'Complete stage & continue'}
            </Text>
            <Ionicons name="arrow-forward" size={18} color={COLORS.darkGreen} />
          </TouchableOpacity>
        )}

        {stage === 4 && (
          <Text style={styles.quizFooter}>Answer all three questions to submit your knowledge check.</Text>
        )}

        <Text style={styles.footer}>FINSTORY • EDUCATION × ENTERTAINMENT × TECHNOLOGY</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.cream },
  stageHeader: { backgroundColor: COLORS.white, paddingTop: 12, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: COLORS.line },
  topBar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 17, gap: 11 },
  backButton: { width: 40, height: 40, borderRadius: 13, backgroundColor: COLORS.cream, alignItems: 'center', justifyContent: 'center' },
  brand: { color: COLORS.green, fontSize: 9, fontWeight: '900', letterSpacing: 1.2 },
  topTitle: { color: COLORS.ink, fontSize: 17, fontWeight: '800', marginTop: 2 },
  stageCount: { backgroundColor: COLORS.paleGreen, paddingHorizontal: 11, paddingVertical: 7, borderRadius: 10 },
  stageCountText: { color: COLORS.darkGreen, fontSize: 11, fontWeight: '800' },
  progressTrack: { height: 5, backgroundColor: '#edf0e9', marginHorizontal: 18, marginTop: 13, borderRadius: 8, overflow: 'hidden' },
  progressFill: { height: 5, backgroundColor: COLORS.green, borderRadius: 8 },
  progressText: { color: COLORS.muted, fontSize: 9, marginHorizontal: 18, marginTop: 5 },
  stageStrip: { paddingHorizontal: 17, paddingTop: 11, gap: 7 },
  stageChip: { flexDirection: 'row', alignItems: 'center', gap: 5, borderWidth: 1, borderColor: COLORS.line, borderRadius: 18, paddingHorizontal: 10, paddingVertical: 8, backgroundColor: COLORS.white },
  stageChipActive: { backgroundColor: COLORS.darkGreen, borderColor: COLORS.darkGreen },
  stageChipDone: { backgroundColor: COLORS.paleGreen, borderColor: '#d8e8d5' },
  stageChipLocked: { opacity: 0.45 },
  stageChipText: { color: COLORS.muted, fontSize: 9, fontWeight: '700' },
  stageChipTextActive: { color: COLORS.white },
  scrollContent: { padding: 17, paddingBottom: 35 },
  hero: { backgroundColor: COLORS.darkGreen, borderRadius: 22, padding: 21, marginBottom: 16 },
  eyebrowPill: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', backgroundColor: 'rgba(200,239,131,0.13)', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 7 },
  eyebrowText: { color: COLORS.lime, fontSize: 9, fontWeight: '900', letterSpacing: 0.7 },
  heroTitle: { color: COLORS.white, fontSize: 25, lineHeight: 31, fontWeight: '900', marginTop: 17 },
  heroDescription: { color: '#d0e1d5', fontSize: 12, lineHeight: 20, marginTop: 8 },
  heroMeta: { flexDirection: 'row', alignItems: 'center', gap: 7, marginTop: 16 },
  heroMetaText: { color: '#d0e1d5', fontSize: 10 },
  metaDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: COLORS.lime, marginHorizontal: 3 },
  contentCard: { backgroundColor: COLORS.white, borderRadius: 18, borderWidth: 1, borderColor: COLORS.line, padding: 17, marginBottom: 13 },
  sectionLabel: { color: COLORS.green, fontSize: 9, fontWeight: '900', letterSpacing: 1, marginBottom: 8 },
  sectionTitle: { color: COLORS.ink, fontSize: 16, lineHeight: 22, fontWeight: '900', marginBottom: 8 },
  bodyText: { color: '#40534b', fontSize: 12, lineHeight: 21, marginTop: 8 },
  infoCard: { flexDirection: 'row', gap: 11, backgroundColor: COLORS.paleGreen, borderRadius: 16, padding: 15, marginBottom: 13 },
  infoTitle: { color: COLORS.darkGreen, fontSize: 12, fontWeight: '900', marginBottom: 5 },
  infoBody: { color: COLORS.darkGreen, fontSize: 11, lineHeight: 18, marginTop: 3 },
  takeaway: { backgroundColor: '#f3f7e8', borderLeftWidth: 3, borderLeftColor: COLORS.green, padding: 12, marginTop: 14, borderRadius: 9 },
  takeawayLabel: { color: COLORS.green, fontSize: 9, fontWeight: '900', letterSpacing: 1 },
  takeawayText: { color: COLORS.darkGreen, fontSize: 12, lineHeight: 19, fontWeight: '700', marginTop: 5 },
  audioCard: { backgroundColor: COLORS.darkGreen, borderRadius: 22, padding: 20, alignItems: 'center', marginBottom: 14 },
  audioArtwork: { width: 76, height: 76, borderRadius: 23, backgroundColor: 'rgba(200,239,131,0.14)', alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  audioEyebrow: { color: COLORS.lime, fontSize: 9, fontWeight: '900', letterSpacing: 1.2 },
  audioTitle: { color: COLORS.white, fontSize: 21, fontWeight: '900', marginTop: 6 },
  audioSubtitle: { color: '#d0e1d5', fontSize: 10, textAlign: 'center', marginTop: 5, lineHeight: 16 },
  audioProgressTrack: { height: 5, backgroundColor: 'rgba(255,255,255,0.2)', width: '100%', borderRadius: 8, marginTop: 24, overflow: 'hidden' },
  audioProgressFill: { height: 5, backgroundColor: COLORS.lime, borderRadius: 8 },
  audioTimeRow: { width: '100%', flexDirection: 'row', justifyContent: 'space-between', marginTop: 7 },
  audioTime: { color: '#d0e1d5', fontSize: 9 },
  audioControls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 27, marginTop: 17 },
  skipButton: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center' },
  skipText: { color: '#d0e1d5', fontSize: 8, marginTop: -4 },
  playButton: { width: 60, height: 60, borderRadius: 30, backgroundColor: COLORS.lime, alignItems: 'center', justifyContent: 'center' },
  speedRow: { flexDirection: 'row', alignItems: 'center', gap: 7, marginTop: 18 },
  audioHint: { color: '#d0e1d5', fontSize: 9, marginRight: 4 },
  speedChip: { borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)', paddingHorizontal: 9, paddingVertical: 6, borderRadius: 9 },
  speedText: { color: COLORS.white, fontSize: 9, fontWeight: '700' },
  audioUnavailable: { width: '100%', backgroundColor: '#f0f6e8', borderRadius: 14, padding: 15, alignItems: 'center', marginTop: 20 },
  audioUnavailableTitle: { color: COLORS.darkGreen, fontSize: 12, fontWeight: '900', marginTop: 8 },
  audioUnavailableText: { color: COLORS.muted, fontSize: 10, lineHeight: 16, textAlign: 'center', marginTop: 6 },
  audioFinished: { color: COLORS.lime, fontSize: 10, fontWeight: '700', marginTop: 12 },
  questionPrompt: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginTop: 13 },
  promptNumber: { width: 23, height: 23, borderRadius: 8, backgroundColor: COLORS.paleGreen, color: COLORS.green, fontSize: 10, fontWeight: '900', textAlign: 'center', textAlignVertical: 'center', overflow: 'hidden', paddingTop: 4 },
  promptText: { flex: 1, color: COLORS.ink, fontSize: 11, lineHeight: 18 },
  exampleBox: { backgroundColor: '#f3f7e8', borderRadius: 11, padding: 12, marginTop: 13 },
  exampleLabel: { color: COLORS.green, fontSize: 8, fontWeight: '900', letterSpacing: 0.8 },
  exampleText: { color: COLORS.darkGreen, fontSize: 11, lineHeight: 18, marginTop: 5 },
  simulationCard: { backgroundColor: COLORS.white, borderRadius: 18, borderWidth: 1, borderColor: COLORS.line, padding: 17, marginBottom: 13 },
  inputLabel: { color: COLORS.green, fontSize: 9, fontWeight: '900', letterSpacing: 0.7, marginBottom: 8 },
  moneyInput: { backgroundColor: COLORS.cream, borderWidth: 1, borderColor: COLORS.line, borderRadius: 12, paddingHorizontal: 13, paddingVertical: 12, color: COLORS.ink, fontSize: 18, fontWeight: '800' },
  simDivider: { height: 1, backgroundColor: COLORS.line, marginVertical: 17 },
  budgetInputRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 },
  budgetInputLabel: { color: COLORS.ink, fontSize: 12, fontWeight: '700' },
  amountInputWrap: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.cream, borderWidth: 1, borderColor: COLORS.line, borderRadius: 10, width: 130, paddingHorizontal: 9 },
  currencyPrefix: { color: COLORS.muted, fontSize: 10, fontWeight: '700' },
  amountInput: { flex: 1, color: COLORS.ink, fontSize: 12, fontWeight: '800', paddingVertical: 9, paddingLeft: 5, textAlign: 'right' },
  summaryLine: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 9 },
  summaryLabel: { color: COLORS.muted, fontSize: 11 },
  summaryValue: { color: COLORS.ink, fontSize: 11, fontWeight: '800' },
  remainingBox: { backgroundColor: COLORS.paleGreen, borderRadius: 13, padding: 14, marginTop: 16 },
  remainingBoxDanger: { backgroundColor: '#fff0ed' },
  remainingLabel: { color: COLORS.green, fontSize: 9, fontWeight: '900', letterSpacing: 1 },
  remainingValue: { color: COLORS.darkGreen, fontSize: 24, fontWeight: '900', marginTop: 3 },
  remainingHint: { color: COLORS.muted, fontSize: 10, lineHeight: 16, marginTop: 4 },
  quizCard: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line, borderRadius: 17, padding: 16, marginBottom: 12 },
  quizNumber: { color: COLORS.green, fontSize: 9, fontWeight: '900', letterSpacing: 0.8 },
  quizQuestion: { color: COLORS.ink, fontSize: 13, lineHeight: 20, fontWeight: '800', marginTop: 8, marginBottom: 10 },
  answerOption: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 11, borderWidth: 1, borderColor: COLORS.line, borderRadius: 11, marginTop: 7 },
  answerOptionSelected: { borderColor: COLORS.green, backgroundColor: '#f1f7ed' },
  answerOptionCorrect: { borderColor: COLORS.green, backgroundColor: '#e8f5e6' },
  answerOptionWrong: { borderColor: COLORS.danger, backgroundColor: '#fff0ed' },
  answerRadio: { width: 17, height: 17, borderRadius: 9, borderWidth: 1.5, borderColor: '#aab8ae', alignItems: 'center', justifyContent: 'center' },
  answerRadioSelected: { borderColor: COLORS.green },
  answerRadioDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.green },
  answerText: { flex: 1, color: COLORS.ink, fontSize: 11, lineHeight: 17 },
  explanationText: { color: COLORS.green, fontSize: 10, lineHeight: 16, marginTop: 10, fontWeight: '600' },
  scoreCard: { backgroundColor: COLORS.paleGreen, borderRadius: 15, padding: 15, marginBottom: 13 },
  scoreTitle: { color: COLORS.darkGreen, fontSize: 15, fontWeight: '900' },
  scoreText: { color: COLORS.darkGreen, fontSize: 11, lineHeight: 17, marginTop: 5 },
  primaryButton: { backgroundColor: COLORS.lime, borderRadius: 14, paddingHorizontal: 17, paddingVertical: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9, marginTop: 7 },
  primaryButtonText: { color: COLORS.darkGreen, fontSize: 12, fontWeight: '900' },
  buttonDisabled: { opacity: 0.45 },
  retryQuizButton: { alignItems: 'center', padding: 13 },
  retryQuizText: { color: COLORS.green, fontSize: 11, fontWeight: '800' },
  quizFooter: { color: COLORS.muted, fontSize: 10, textAlign: 'center', marginTop: 12 },
  completionHero: { backgroundColor: COLORS.darkGreen, borderRadius: 22, padding: 24, alignItems: 'center', marginBottom: 15 },
  completionIcon: { width: 82, height: 82, borderRadius: 27, backgroundColor: COLORS.lime, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  completionEyebrow: { color: COLORS.lime, fontSize: 9, fontWeight: '900', letterSpacing: 1.2 },
  completionTitle: { color: COLORS.white, fontSize: 22, lineHeight: 29, fontWeight: '900', textAlign: 'center', marginTop: 10 },
  completionDescription: { color: '#d0e1d5', fontSize: 11, lineHeight: 18, textAlign: 'center', marginTop: 9 },
  takeawayRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginTop: 13 },
  takeawayNumber: { width: 23, height: 23, borderRadius: 8, backgroundColor: COLORS.paleGreen, alignItems: 'center', justifyContent: 'center' },
  takeawayNumberText: { color: COLORS.green, fontSize: 10, fontWeight: '900' },
  takeawayRowText: { flex: 1, color: COLORS.ink, fontSize: 11, lineHeight: 18, paddingTop: 2 },
  nextLessonCard: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line, borderRadius: 18, padding: 17, marginTop: 2 },
  nextLessonEyebrow: { color: COLORS.green, fontSize: 9, fontWeight: '900', letterSpacing: 1 },
  nextLessonTitle: { color: COLORS.ink, fontSize: 16, lineHeight: 22, fontWeight: '900', marginTop: 7 },
  nextLessonText: { color: COLORS.muted, fontSize: 11, lineHeight: 18, marginTop: 5, marginBottom: 10 },
  footer: { color: COLORS.muted, fontSize: 8, fontWeight: '800', letterSpacing: 0.7, textAlign: 'center', marginTop: 24, marginBottom: 8 },

  // NEW STAGE 3 STYLES
  seedMainCard: { backgroundColor: COLORS.darkGreen, borderRadius: 20, padding: 22, alignItems: 'center', marginBottom: 14 },
  seedMainIcon: { width: 68, height: 68, borderRadius: 23, backgroundColor: COLORS.lime, alignItems: 'center', justifyContent: 'center', marginBottom: 13 },
  seedMainEyebrow: { color: COLORS.lime, fontSize: 9, fontWeight: '900', letterSpacing: 1.3 },
  seedMainTitle: { color: COLORS.white, fontSize: 27, fontWeight: '900', marginTop: 7, textAlign: 'center' },
  seedMainText: { color: '#d0e1d5', fontSize: 12, lineHeight: 20, textAlign: 'center', marginTop: 9 },
  storyExplanationCard: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line, borderRadius: 18, padding: 16, marginBottom: 13 },
  storySectionHeading: { flexDirection: 'row', alignItems: 'center', gap: 11, marginBottom: 15 },
  storySectionNumber: { width: 39, height: 39, borderRadius: 13, backgroundColor: COLORS.paleGreen, alignItems: 'center', justifyContent: 'center' },
  storySectionNumberText: { color: COLORS.green, fontSize: 12, fontWeight: '900' },
  storySectionEyebrow: { color: COLORS.green, fontSize: 8, fontWeight: '900', letterSpacing: 1 },
  storySectionTitle: { color: COLORS.ink, fontSize: 16, lineHeight: 21, fontWeight: '900', marginTop: 3 },
  storySpokenText: { color: '#40534b', fontSize: 12, lineHeight: 22, marginTop: 10 },
  moneyCycle: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', backgroundColor: '#f3f7e8', borderRadius: 14, padding: 14, marginTop: 15, marginBottom: 8 },
  moneyCycleItem: { alignItems: 'center', flex: 1 },
  moneyCycleTitle: { color: COLORS.darkGreen, fontSize: 10, fontWeight: '900', marginTop: 6 },
  moneyCycleText: { color: COLORS.muted, fontSize: 9, textAlign: 'center', marginTop: 3 },
  storyHighlight: { flexDirection: 'row', alignItems: 'flex-start', gap: 11, backgroundColor: '#edf5e8', borderLeftWidth: 3, borderLeftColor: COLORS.green, borderRadius: 11, padding: 13, marginTop: 16 },
  storyHighlightTitle: { color: COLORS.green, fontSize: 8, fontWeight: '900', letterSpacing: 1 },
  storyHighlightText: { color: COLORS.darkGreen, fontSize: 11, lineHeight: 18, fontWeight: '700', marginTop: 4 },
  farmerIllustration: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-evenly', backgroundColor: '#f3f7e8', borderRadius: 14, padding: 15, marginBottom: 9 },
  seedComparison: { flexDirection: 'row', backgroundColor: '#f7f8f2', borderRadius: 13, padding: 12, marginTop: 15 },
  seedComparisonItem: { flex: 1, alignItems: 'center', padding: 7 },
  seedComparisonDivider: { width: 1, backgroundColor: COLORS.line, marginVertical: 7 },
  seedComparisonTitle: { color: COLORS.ink, fontSize: 9, fontWeight: '900', textAlign: 'center', marginTop: 8 },
  seedComparisonText: { color: COLORS.muted, fontSize: 9, lineHeight: 15, textAlign: 'center', marginTop: 5 },
  friendComparison: { flexDirection: 'row', gap: 9, marginTop: 15 },
  friendCard: { flex: 1, borderWidth: 1, borderColor: COLORS.line, borderRadius: 13, padding: 10, backgroundColor: '#fbfcf9' },
  friendIconKwame: { width: 48, height: 48, borderRadius: 16, backgroundColor: '#fff0ed', alignItems: 'center', justifyContent: 'center', alignSelf: 'center' },
  friendIconEvans: { width: 48, height: 48, borderRadius: 16, backgroundColor: COLORS.paleGreen, alignItems: 'center', justifyContent: 'center', alignSelf: 'center' },
  friendName: { color: COLORS.ink, fontSize: 12, fontWeight: '900', textAlign: 'center', marginTop: 8 },
  friendDescription: { color: COLORS.muted, fontSize: 9, textAlign: 'center', marginTop: 3, minHeight: 26 },
  friendDivider: { height: 1, backgroundColor: COLORS.line, marginVertical: 9 },
  friendPoint: { flexDirection: 'row', alignItems: 'flex-start', gap: 5, marginTop: 8 },
  friendPointText: { flex: 1, color: COLORS.ink, fontSize: 9, lineHeight: 14 },
  friendOutcome: { color: COLORS.darkGreen, fontSize: 9, lineHeight: 14, fontWeight: '800', marginTop: 12, paddingTop: 9, borderTopWidth: 1, borderTopColor: COLORS.line },
  saveFirstVisual: { backgroundColor: '#f3f7e8', borderRadius: 14, padding: 13, alignItems: 'center', marginTop: 15 },
  saveFirstStep: { flexDirection: 'row', alignItems: 'center', width: '100%', gap: 11, backgroundColor: COLORS.white, borderRadius: 11, padding: 11 },
  saveFirstStepActive: { borderWidth: 1, borderColor: '#a8c98e', backgroundColor: '#fafff5' },
  saveFirstIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: COLORS.paleGreen, alignItems: 'center', justifyContent: 'center' },
  saveFirstTitle: { color: COLORS.darkGreen, fontSize: 11, fontWeight: '900' },
  saveFirstText: { color: COLORS.muted, fontSize: 9, lineHeight: 14, marginTop: 3 },
  incomeGrowthCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#f3f7e8', borderRadius: 13, padding: 10, marginTop: 15 },
  incomeGrowthItem: { flex: 1, alignItems: 'center', paddingHorizontal: 2 },
  incomeGrowthTitle: { color: COLORS.darkGreen, fontSize: 8, fontWeight: '900', marginTop: 6 },
  incomeGrowthText: { color: COLORS.muted, fontSize: 8, lineHeight: 13, textAlign: 'center', marginTop: 4 },
  harvestCard: { backgroundColor: COLORS.darkGreen, borderRadius: 15, padding: 19, alignItems: 'center', marginTop: 16 },
  harvestTitle: { color: COLORS.lime, fontSize: 11, fontWeight: '900', letterSpacing: 1, marginTop: 9 },
  harvestText: { color: COLORS.white, fontSize: 11, lineHeight: 18, textAlign: 'center', marginTop: 7 },
  storyFinalTakeaway: { backgroundColor: '#f3f7e8', borderWidth: 1, borderColor: '#d7e8ce', borderRadius: 15, padding: 16, marginTop: 14 },
  storyFinalEyebrow: { color: COLORS.green, fontSize: 8, fontWeight: '900', letterSpacing: 1 },
  storyFinalTitle: { color: COLORS.darkGreen, fontSize: 25, fontWeight: '900', marginTop: 9 },
  storyFinalText: { color: COLORS.darkGreen, fontSize: 11, lineHeight: 18, marginTop: 8 },
  storyFinalDivider: { height: 1, backgroundColor: '#cbdcc1', marginVertical: 13 },
  storyFinalClosing: { color: COLORS.darkGreen, fontSize: 13, lineHeight: 21, fontWeight: '900' },
  reflectionCard: { backgroundColor: '#fff9e9', borderWidth: 1, borderColor: '#f0e3bd', borderRadius: 18, padding: 17, marginBottom: 14 },
  reflectionIcon: { width: 47, height: 47, borderRadius: 15, backgroundColor: '#f7e8b9', alignItems: 'center', justifyContent: 'center' },
  reflectionEyebrow: { color: '#87651d', fontSize: 8, fontWeight: '900', letterSpacing: 1, marginTop: 12 },
  reflectionTitle: { color: COLORS.ink, fontSize: 19, fontWeight: '900', marginTop: 6 },
  reflectionText: { color: '#66583b', fontSize: 11, lineHeight: 18, marginTop: 8 },
  reflectionQuestion: { color: COLORS.darkGreen, fontSize: 12, lineHeight: 20, fontWeight: '800', marginTop: 12, backgroundColor: '#fffdf6', borderRadius: 10, padding: 12 },

  // STAGE 4: INTERACTIVE BUDGET SIMULATOR
  simHeroMeta: { flexDirection: 'row', alignItems: 'center', gap: 7, marginTop: 15 },
  simHeroMetaText: { color: '#d0e1d5', fontSize: 10, fontWeight: '700' },
  simSectionHeading: { flexDirection: 'row', alignItems: 'center', gap: 11, marginBottom: 14 },
  simSectionIcon: { width: 42, height: 42, borderRadius: 13, backgroundColor: COLORS.paleGreen, alignItems: 'center', justifyContent: 'center' },
  simSectionTitle: { color: COLORS.ink, fontSize: 14, fontWeight: '900' },
  simSectionSubtitle: { color: COLORS.muted, fontSize: 9, lineHeight: 14, marginTop: 3 },
  incomeModeSwitch: { flexDirection: 'row', backgroundColor: COLORS.cream, borderRadius: 11, padding: 4, marginBottom: 12 },
  incomeModeButton: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: 8 },
  incomeModeButtonActive: { backgroundColor: COLORS.darkGreen },
  incomeModeText: { color: COLORS.muted, fontSize: 10, fontWeight: '800' },
  incomeModeTextActive: { color: COLORS.white },
  salaryDropdown: { minHeight: 52, borderWidth: 1, borderColor: COLORS.line, backgroundColor: COLORS.cream, borderRadius: 12, paddingHorizontal: 13, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  salaryDropdownLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  salaryDropdownCurrency: { color: COLORS.muted, fontSize: 12, fontWeight: '800' },
  salaryDropdownValue: { color: COLORS.ink, fontSize: 20, fontWeight: '900' },
  salaryOptionsContainer: { backgroundColor: '#f8faf5', borderWidth: 1, borderColor: COLORS.line, borderRadius: 12, padding: 12, marginTop: 8 },
  salaryOptionsHeading: { color: COLORS.green, fontSize: 8, fontWeight: '900', letterSpacing: 0.8, marginBottom: 10 },
  salaryOptionsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  salaryOption: { minWidth: '22%', flexGrow: 1, alignItems: 'center', borderWidth: 1, borderColor: COLORS.line, backgroundColor: COLORS.white, borderRadius: 8, paddingVertical: 9, paddingHorizontal: 5 },
  salaryOptionActive: { backgroundColor: COLORS.darkGreen, borderColor: COLORS.darkGreen },
  salaryOptionText: { color: COLORS.ink, fontSize: 10, fontWeight: '800' },
  salaryOptionTextActive: { color: COLORS.white },
  salaryOptionsHint: { color: COLORS.muted, fontSize: 9, lineHeight: 14, marginTop: 10 },
  manualSalaryWrap: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.cream, borderWidth: 1, borderColor: COLORS.line, borderRadius: 12, paddingHorizontal: 13 },
  manualSalaryInput: { flex: 1, color: COLORS.ink, fontSize: 17, fontWeight: '800', paddingVertical: 13, paddingLeft: 8 },
  categoryHeadingRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  categoryCountBadge: { backgroundColor: COLORS.paleGreen, borderRadius: 10, paddingHorizontal: 9, paddingVertical: 6 },
  categoryCountText: { color: COLORS.green, fontSize: 9, fontWeight: '800' },
  categoryBudgetCard: { borderWidth: 1, borderColor: COLORS.line, borderRadius: 13, padding: 12, marginTop: 9, backgroundColor: '#fcfdfb' },
  categoryTopRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  categoryIdentity: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  categoryIcon: { width: 38, height: 38, borderRadius: 12, backgroundColor: '#edf2e9', alignItems: 'center', justifyContent: 'center' },
  savingsCategoryIcon: { backgroundColor: '#e4f2df' },
  categoryName: { color: COLORS.ink, fontSize: 11, fontWeight: '900' },
  categoryType: { color: COLORS.muted, fontSize: 8, marginTop: 3 },
  removeCategoryButton: { width: 32, height: 32, borderRadius: 9, backgroundColor: '#fff0ed', alignItems: 'center', justifyContent: 'center' },
  categoryAmountInput: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.cream, borderWidth: 1, borderColor: COLORS.line, borderRadius: 9, marginTop: 10, paddingHorizontal: 10 },
  categoryAmountTextInput: { flex: 1, color: COLORS.ink, fontSize: 13, fontWeight: '800', textAlign: 'right', paddingVertical: 9, paddingLeft: 8 },
  addCategoryButton: { flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 1, borderStyle: 'dashed', borderColor: '#a9c9a2', borderRadius: 12, padding: 11, marginTop: 12 },
  addCategoryIcon: { width: 35, height: 35, borderRadius: 11, backgroundColor: COLORS.paleGreen, alignItems: 'center', justifyContent: 'center' },
  addCategoryButtonTitle: { color: COLORS.darkGreen, fontSize: 10, fontWeight: '900' },
  addCategoryButtonSubtitle: { color: COLORS.muted, fontSize: 8, marginTop: 3 },
  addCategoryPanel: { backgroundColor: '#f5f8f0', borderRadius: 12, padding: 13, marginTop: 9 },
  addCategoryTitle: { color: COLORS.darkGreen, fontSize: 12, fontWeight: '900' },
  addCategoryDescription: { color: COLORS.muted, fontSize: 9, lineHeight: 14, marginTop: 4 },
  newCategoryInput: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line, borderRadius: 9, paddingHorizontal: 11, paddingVertical: 10, color: COLORS.ink, fontSize: 11, marginTop: 10 },
  categoryError: { color: COLORS.danger, fontSize: 9, marginTop: 6 },
  addCategoryActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8, marginTop: 11 },
  cancelCategoryButton: { borderWidth: 1, borderColor: COLORS.line, borderRadius: 9, paddingHorizontal: 13, paddingVertical: 9 },
  cancelCategoryText: { color: COLORS.muted, fontSize: 9, fontWeight: '800' },
  confirmCategoryButton: { backgroundColor: COLORS.darkGreen, borderRadius: 9, paddingHorizontal: 13, paddingVertical: 9 },
  confirmCategoryText: { color: COLORS.white, fontSize: 9, fontWeight: '800' },
  budgetSummaryHeader: { marginBottom: 8 },
  allocationSection: { marginTop: 18 },
  allocationHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  allocationTitle: { color: COLORS.ink, fontSize: 11, fontWeight: '900' },
  allocationPercentage: { color: COLORS.green, fontSize: 9, fontWeight: '800' },
  allocationTrack: { height: 11, flexDirection: 'row', backgroundColor: '#edf0e9', borderRadius: 10, overflow: 'hidden', marginTop: 9 },
  allocationExpenseFill: { height: 11, backgroundColor: '#8eaa87' },
  allocationSavingsFill: { height: 11, backgroundColor: COLORS.green },
  allocationLegend: { flexDirection: 'row', gap: 17, marginTop: 9 },
  allocationLegendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  expenseLegendDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#8eaa87' },
  savingsLegendDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.green },
  allocationLegendText: { color: COLORS.muted, fontSize: 9 },
  savingsPercentageCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f0f6e9', borderRadius: 12, padding: 12, marginTop: 15 },
  savingsPercentageTitle: { color: COLORS.darkGreen, fontSize: 11, fontWeight: '900' },
  savingsPercentageSubtitle: { color: COLORS.muted, fontSize: 8, marginTop: 3 },
  savingsPercentageValue: { color: COLORS.green, fontSize: 23, fontWeight: '900' },
  simulationInsightCard: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, backgroundColor: '#fff9e9', borderWidth: 1, borderColor: '#f0e3bd', borderRadius: 12, padding: 12, marginTop: 13 },
  simulationInsightTitle: { color: COLORS.darkGreen, fontSize: 10, fontWeight: '900' },
  simulationInsightText: { color: '#66583b', fontSize: 9, lineHeight: 15, marginTop: 4 },
  resetBudgetButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, paddingVertical: 12, marginTop: 8 },
  resetBudgetText: { color: COLORS.green, fontSize: 10, fontWeight: '800' },

});
