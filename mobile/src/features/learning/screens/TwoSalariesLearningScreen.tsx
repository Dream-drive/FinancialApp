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
import type { Lesson } from '../types/learning';
import { TWO_SALARIES_AUDIO_URL } from '../../../config/api';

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

type Props = {
  lesson: Lesson;
  onBack: () => void;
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
  const [food, setFood] = useState('800');
  const [transport, setTransport] = useState('500');
  const [bills, setBills] = useState('300');
  const [savings, setSavings] = useState('400');
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const money = (value: string) => {
    const parsed = Number(value);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  };

  const budget = useMemo(() => {
    const income = money(salary);
    const total = money(food) + money(transport) + money(bills) + money(savings);
    return { income, total, remaining: income - total };
  }, [salary, food, transport, bills, savings]);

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
  const storyCanContinue =
    !audioReady ||
    audioStatus.didJustFinish ||
    Boolean(audioStatus.error) ||
    completedStages.includes(1);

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
              <TouchableOpacity
                onPress={() => player.seekTo(Math.max(0, currentTime - 15))}
                style={[styles.skipButton, !audioStatus.isLoaded && styles.disabledAudioControl]}
                disabled={!audioStatus.isLoaded}
              >
                <Ionicons name="play-back" size={21} color={COLORS.white} />
                <Text style={styles.skipText}>15</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => (audioStatus.playing ? player.pause() : player.play())}
                style={[styles.playButton, !audioStatus.isLoaded && styles.disabledAudioControl]}
                disabled={!audioStatus.isLoaded}
              >
                <Ionicons name={audioStatus.playing ? 'pause' : 'play'} size={27} color={COLORS.darkGreen} />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() =>
                  player.seekTo(
                    duration > 0
                      ? Math.min(duration, currentTime + 15)
                      : currentTime + 15
                  )
                }
                style={[styles.skipButton, !audioStatus.isLoaded && styles.disabledAudioControl]}
                disabled={!audioStatus.isLoaded}
              >
                <Ionicons name="play-forward" size={21} color={COLORS.white} />
                <Text style={styles.skipText}>15</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.speedRow}>
              <Text style={styles.audioHint}>Playback speed</Text>
              {[1, 1.25, 1.5, 2].map(speed => (
                <TouchableOpacity
                  key={speed}
                  onPress={() => { player.playbackRate = speed; }}
                  style={[
                    styles.speedChip,
                    audioStatus.playbackRate === speed && styles.speedChipSelected,
                    !audioStatus.isLoaded && styles.disabledAudioControl,
                  ]}
                  disabled={!audioStatus.isLoaded}
                >
                  <Text style={styles.speedText}>{speed}×</Text>
                </TouchableOpacity>
              ))}
            </View>
            {audioStatus.didJustFinish && (
              <Text style={styles.audioFinished}>Story finished. You can continue to the lesson.</Text>
            )}
            {audioStatus.error && (
              <Text style={styles.audioUnavailableText}>
                The recording could not be loaded. Check your connection or continue without audio.
              </Text>
            )}
          </>
        ) : (
          <View style={styles.audioUnavailable}>
            <Ionicons name="cloud-download-outline" size={22} color={COLORS.green} />
            <Text style={styles.audioUnavailableTitle}>Your story audio will appear here</Text>
            <Text style={styles.audioUnavailableText}>
              Add the hosted recording URL as EXPO_PUBLIC_TWO_SALARIES_AUDIO_URL in the mobile .env file.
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

  const renderLearning = () => (
    <>
      <View style={styles.hero}>
        <View style={styles.eyebrowPill}>
          <Ionicons name="school-outline" size={14} color={COLORS.lime} />
          <Text style={styles.eyebrowText}>STAGE 3 · UNDERSTAND</Text>
        </View>
        <Text style={styles.heroTitle}>What the story teaches us</Text>
        <Text style={styles.heroDescription}>
          Connect the story to the everyday financial decisions you make.
        </Text>
      </View>

      {[
        {
          title: '1. Income: know what comes in',
          text: 'Income is money received from work, business, services, investments or other sources. Before making spending plans, know how much money you can actually use. If your income changes from month to month, plan carefully using a realistic amount.',
          example: 'Example: If your take-home salary is GH₵2,000, that is the amount you begin planning with, not a hoped-for future payment.',
        },
        {
          title: '2. Needs and wants: know the difference',
          text: 'Needs are things that are important for daily living, such as basic food, housing, essential transport and necessary bills. Wants are things you would like to have but can delay or live without. Some expenses may be needs for one person and wants for another depending on their situation.',
          example: 'Ask yourself: Is this necessary now? Can I choose a less expensive option? Can it wait?',
        },
        {
          title: '3. Spending: make deliberate choices',
          text: 'Every time you spend, you use money that could have served another purpose. This does not mean you should never enjoy your income. It means you should spend with a plan and avoid allowing small, repeated purchases to consume money meant for important priorities.',
          example: 'Write down your regular expenses for a week. You may discover spending patterns you did not notice.',
        },
        {
          title: '4. Budgeting: give your money a plan',
          text: 'A budget is a plan for how income will be shared among expenses, savings and other priorities. A useful budget is realistic. It should reflect your actual income and responsibilities, and it should be reviewed when your situation changes.',
          example: 'List income first, then essential expenses, savings and other planned spending. Check that the total does not exceed your income.',
        },
        {
          title: '5. Saving: prepare for tomorrow',
          text: 'Saving means setting aside part of your money for a future need or goal. You can save for emergencies, education, equipment, a business plan or another important purpose. Even a small amount saved consistently can help build the habit.',
          example: 'Choose a savings target that fits your income. Keep it separate from the money you use for everyday spending where possible.',
        },
      ].map(section => (
        <View key={section.title} style={styles.contentCard}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          <Text style={styles.bodyText}>{section.text}</Text>
          <View style={styles.exampleBox}>
            <Text style={styles.exampleLabel}>PUT IT INTO PRACTICE</Text>
            <Text style={styles.exampleText}>{section.example}</Text>
          </View>
        </View>
      ))}

      <View style={styles.infoCard}>
        <Ionicons name="leaf-outline" size={22} color={COLORS.green} />
        <View style={{ flex: 1 }}>
          <Text style={styles.infoTitle}>Remember the bigger idea</Text>
          <Text style={styles.infoBody}>
            Work can help us earn. Knowledge helps us make decisions. Discipline helps us act on those decisions. Managing money is a skill that can be learned and improved.
          </Text>
        </View>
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
        <Text style={styles.heroTitle}>Plan a monthly salary</Text>
        <Text style={styles.heroDescription}>
          Try a simple budget. Change the amounts and see how your choices affect what remains.
        </Text>
      </View>

      <View style={styles.simulationCard}>
        <Text style={styles.inputLabel}>MONTHLY TAKE-HOME INCOME (GH₵)</Text>
        <TextInput
          value={salary}
          onChangeText={setSalary}
          keyboardType="numeric"
          style={styles.moneyInput}
          placeholder="Enter your income"
          placeholderTextColor={COLORS.muted}
        />
        <View style={styles.simDivider} />
        <Text style={styles.sectionTitle}>Plan where the money goes</Text>
        {[
          { label: 'Food', value: food, setter: setFood },
          { label: 'Transport', value: transport, setter: setTransport },
          { label: 'Bills', value: bills, setter: setBills },
          { label: 'Savings', value: savings, setter: setSavings },
        ].map(item => (
          <View key={item.label} style={styles.budgetInputRow}>
            <Text style={styles.budgetInputLabel}>{item.label}</Text>
            <View style={styles.amountInputWrap}>
              <Text style={styles.currencyPrefix}>GH₵</Text>
              <TextInput
                value={item.value}
                onChangeText={item.setter}
                keyboardType="numeric"
                style={styles.amountInput}
                placeholder="0"
                placeholderTextColor={COLORS.muted}
              />
            </View>
          </View>
        ))}

        <View style={styles.simDivider} />
        <View style={styles.summaryLine}>
          <Text style={styles.summaryLabel}>Total planned</Text>
          <Text style={styles.summaryValue}>GH₵{budget.total.toLocaleString('en-GH')}</Text>
        </View>
        <View style={styles.summaryLine}>
          <Text style={styles.summaryLabel}>Income</Text>
          <Text style={styles.summaryValue}>GH₵{budget.income.toLocaleString('en-GH')}</Text>
        </View>
        <View style={[styles.remainingBox, budget.remaining < 0 && styles.remainingBoxDanger]}>
          <Text style={styles.remainingLabel}>{budget.remaining >= 0 ? 'MONEY LEFT' : 'OVER BUDGET'}</Text>
          <Text style={[styles.remainingValue, budget.remaining < 0 && { color: COLORS.danger }]}>
            GH₵{Math.abs(budget.remaining).toLocaleString('en-GH')}
          </Text>
          <Text style={styles.remainingHint}>
            {budget.remaining > 0
              ? 'You have money not yet assigned. Give it a purpose.'
              : budget.remaining === 0
              ? 'Every cedi has been assigned. Check that your plan is realistic.'
              : 'Your plan is higher than your income. Reduce or rearrange some amounts.'}
          </Text>
        </View>
      </View>

      <View style={styles.infoCard}>
        <Ionicons name="information-circle-outline" size={21} color={COLORS.green} />
        <View style={{ flex: 1 }}>
          <Text style={styles.infoTitle}>There is no single perfect budget</Text>
          <Text style={styles.infoBody}>
            Your needs and responsibilities may differ from another person's. The important thing is to make a realistic plan, cover essential commitments and include saving where possible.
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
              {stage === 1 && (!audioReady || audioStatus.error)
                ? 'Continue to the lesson'
                : 'Complete stage & continue'}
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
  disabledAudioControl: { opacity: 0.5 },
  skipText: { color: '#d0e1d5', fontSize: 8, marginTop: -4 },
  playButton: { width: 60, height: 60, borderRadius: 30, backgroundColor: COLORS.lime, alignItems: 'center', justifyContent: 'center' },
  speedRow: { flexDirection: 'row', alignItems: 'center', gap: 7, marginTop: 18 },
  audioHint: { color: '#d0e1d5', fontSize: 9, marginRight: 4 },
  speedChip: { borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)', paddingHorizontal: 9, paddingVertical: 6, borderRadius: 9 },
  speedChipSelected: { backgroundColor: '#3b8666', borderColor: COLORS.lime },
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
});
