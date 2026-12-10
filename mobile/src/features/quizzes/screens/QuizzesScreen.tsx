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
import { Card } from '../../../components/ui/Card';
import { LoadingState } from '../../../components/feedback/LoadingState';
import { Toast } from '../../../components/feedback/Toast';
import { getAuthSession } from '../../auth/store/authStore';
import { QuizCard } from '../components/QuizCard';
import { fetchQuiz, fetchQuizzes, submitQuiz } from '../services/quizApi';
import type {
  QuizAnswer,
  QuizDetail,
  QuizResult,
  QuizSummary,
} from '../types/quiz';

type QuizzesScreenProps = {
  onBack: () => void;
  onQuizCompleted?: () => void;
};

export default function QuizzesScreen({
  onBack,
  onQuizCompleted,
}: QuizzesScreenProps) {
  const [quizzes, setQuizzes] = useState<QuizSummary[]>([]);
  const [selectedQuiz, setSelectedQuiz] = useState<QuizDetail | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<QuizResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isOpeningQuiz, setIsOpeningQuiz] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadQuizzes = useCallback(async (refresh = false) => {
    if (refresh) setIsRefreshing(true);
    else setIsLoading(true);
    setError(null);

    try {
      setQuizzes(await fetchQuizzes());
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : 'Unable to load quizzes.'
      );
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    fetchQuizzes()
      .then((items) => {
        if (active) setQuizzes(items);
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : 'Unable to load quizzes.'
          );
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const openQuiz = async (quiz: QuizSummary) => {
    setIsOpeningQuiz(true);
    setError(null);
    setAnswers({});
    setResult(null);

    try {
      setSelectedQuiz(await fetchQuiz(quiz.id));
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : 'Unable to open this quiz.'
      );
    } finally {
      setIsOpeningQuiz(false);
    }
  };

  const handleSubmit = async () => {
    if (!selectedQuiz) return;
    if (Object.keys(answers).length !== selectedQuiz.questions.length) {
      setError('Choose an answer for every question before submitting.');
      return;
    }

    setIsSubmitting(true);
    setError(null);
    try {
      const session = await getAuthSession();
      if (!session) {
        throw new Error('Sign in again to submit and save your quiz result.');
      }

      const submittedAnswers: QuizAnswer[] = selectedQuiz.questions.map(
        (question) => ({
          questionId: question.id,
          optionId: answers[question.id],
        })
      );
      const quizResult = await submitQuiz(
        session,
        selectedQuiz.id,
        submittedAnswers
      );
      setResult(quizResult);
      onQuizCompleted?.();
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'Unable to submit your quiz.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const returnToQuizList = () => {
    setSelectedQuiz(null);
    setAnswers({});
    setResult(null);
    setError(null);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.topBar}>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={selectedQuiz ? 'Back to quizzes' : 'Back home'}
          onPress={selectedQuiz ? returnToQuizList : onBack}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={21} color="#10251f" />
        </TouchableOpacity>
        <View style={styles.headerText}>
          <Text style={styles.brand}>FINSTORY PRACTICE</Text>
          <Text style={styles.topTitle}>
            {selectedQuiz ? selectedQuiz.title : 'Financial Quizzes'}
          </Text>
        </View>
        {!selectedQuiz && (
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Refresh quizzes"
            onPress={() => loadQuizzes(true)}
            style={styles.refreshButton}
          >
            {isRefreshing ? (
              <ActivityIndicator size="small" color="#176b4b" />
            ) : (
              <Ionicons name="refresh-outline" size={20} color="#176b4b" />
            )}
          </TouchableOpacity>
        )}
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {error && (
          <Toast
            title="Something went wrong"
            message={error}
            onDismiss={() => setError(null)}
          />
        )}

        {isOpeningQuiz ? (
          <LoadingState
            title="Opening quiz"
            message="Preparing your questions..."
          />
        ) : selectedQuiz ? (
          result ? (
            <View>
              <Card style={styles.resultCard}>
                <Ionicons
                  name={result.passed ? 'trophy' : 'school'}
                  size={38}
                  color={result.passed ? '#176b4b' : '#a87520'}
                />
                <Text style={styles.resultTitle}>
                  {result.passed ? 'Quiz passed!' : 'Keep practising'}
                </Text>
                <Text style={styles.resultScore}>{result.score}%</Text>
                <Text style={styles.resultDescription}>
                  {result.correctCount} of {result.totalQuestions} correct ·
                  {' '}passing score {result.passingScore}%
                </Text>
              </Card>

              <Text style={styles.sectionTitle}>Review your answers</Text>
              {result.review.map((item, index) => (
                <Card key={item.questionId} style={styles.reviewCard}>
                  <View style={styles.reviewHeading}>
                    <Ionicons
                      name={item.isCorrect ? 'checkmark-circle' : 'close-circle'}
                      size={19}
                      color={item.isCorrect ? '#176b4b' : '#b74747'}
                    />
                    <Text style={styles.reviewNumber}>Question {index + 1}</Text>
                  </View>
                  <Text style={styles.reviewQuestion}>{item.question}</Text>
                  <Text style={styles.reviewAnswer}>
                    Your answer: {item.selectedOptionText}
                  </Text>
                  {!item.isCorrect && (
                    <Text style={styles.reviewCorrect}>
                      Correct answer: {item.correctOptionText}
                    </Text>
                  )}
                  <Text style={styles.reviewExplanation}>{item.explanation}</Text>
                </Card>
              ))}

              <Button
                title="Try again"
                onPress={() => {
                  setAnswers({});
                  setResult(null);
                  setError(null);
                }}
                style={styles.actionButton}
              />
              <Button
                title="Back to quizzes"
                variant="secondary"
                onPress={returnToQuizList}
                style={styles.actionButton}
              />
            </View>
          ) : (
            <View>
              <View style={styles.quizIntro}>
                <Text style={styles.quizDescription}>
                  {selectedQuiz.description}
                </Text>
                <Text style={styles.quizMeta}>
                  {selectedQuiz.questions.length} questions · Pass with
                  {' '}{selectedQuiz.passingScore}% or higher
                </Text>
              </View>

              {selectedQuiz.questions.map((question, index) => (
                <Card key={question.id} style={styles.questionCard}>
                  <Text style={styles.questionNumber}>
                    QUESTION {index + 1} OF {selectedQuiz.questions.length}
                  </Text>
                  <Text style={styles.questionText}>{question.question}</Text>
                  {question.options.map((option) => {
                    const selected = answers[question.id] === option.id;
                    return (
                      <TouchableOpacity
                        key={option.id}
                        accessibilityRole="radio"
                        accessibilityState={{ selected }}
                        onPress={() =>
                          setAnswers((current) => ({
                            ...current,
                            [question.id]: option.id,
                          }))
                        }
                        style={[
                          styles.option,
                          selected && styles.optionSelected,
                        ]}
                      >
                        <View
                          style={[
                            styles.radio,
                            selected && styles.radioSelected,
                          ]}
                        >
                          {selected && <View style={styles.radioDot} />}
                        </View>
                        <Text
                          style={[
                            styles.optionText,
                            selected && styles.optionTextSelected,
                          ]}
                        >
                          {option.text}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </Card>
              ))}

              <Button
                title="Submit answers"
                onPress={() => { void handleSubmit(); }}
                loading={isSubmitting}
                disabled={
                  isSubmitting
                  || Object.keys(answers).length !== selectedQuiz.questions.length
                }
                style={styles.actionButton}
              />
            </View>
          )
        ) : isLoading ? (
          <LoadingState
            title="Loading quizzes"
            message="Finding a quick way to practise your money skills..."
          />
        ) : quizzes.length === 0 && !error ? (
          <View style={styles.emptyState}>
            <Ionicons name="help-circle-outline" size={38} color="#64756e" />
            <Text style={styles.emptyTitle}>No quizzes available</Text>
            <Text style={styles.emptyMessage}>
              Check back soon for new financial knowledge checks.
            </Text>
          </View>
        ) : (
          <View>
            <View style={styles.listIntro}>
              <Text style={styles.listHeading}>Practice what you know</Text>
              <Text style={styles.listDescription}>
                Choose a quiz, answer every question and review the explanations
                to strengthen your financial skills.
              </Text>
            </View>
            {quizzes.map((quiz) => (
              <QuizCard
                key={quiz.id}
                quiz={quiz}
                onPress={() => { void openQuiz(quiz); }}
              />
            ))}
            {error && (
              <Button
                title="Try again"
                onPress={() => { void loadQuizzes(); }}
                style={styles.actionButton}
              />
            )}
          </View>
        )}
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
  headerText: {
    flex: 1,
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
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: 18,
    paddingBottom: 30,
  },
  listIntro: {
    backgroundColor: '#edf5e7',
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
  },
  listHeading: {
    color: '#10251f',
    fontSize: 21,
    fontWeight: '900',
  },
  listDescription: {
    color: '#64756e',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 7,
  },
  quizIntro: {
    marginBottom: 15,
  },
  quizDescription: {
    color: '#40534b',
    fontSize: 13,
    lineHeight: 20,
  },
  quizMeta: {
    color: '#176b4b',
    fontSize: 10,
    fontWeight: '800',
    marginTop: 8,
  },
  questionCard: {
    padding: 16,
    marginBottom: 13,
  },
  questionNumber: {
    color: '#176b4b',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
  questionText: {
    color: '#10251f',
    fontSize: 14,
    lineHeight: 21,
    fontWeight: '800',
    marginTop: 8,
    marginBottom: 12,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e3e9e2',
    borderRadius: 11,
    padding: 11,
    marginTop: 8,
  },
  optionSelected: {
    borderColor: '#176b4b',
    backgroundColor: '#edf5e7',
  },
  radio: {
    width: 18,
    height: 18,
    borderWidth: 1.5,
    borderColor: '#96a69d',
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  radioSelected: {
    borderColor: '#176b4b',
  },
  radioDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#176b4b',
  },
  optionText: {
    flex: 1,
    color: '#40534b',
    fontSize: 11,
    lineHeight: 17,
  },
  optionTextSelected: {
    color: '#10251f',
    fontWeight: '700',
  },
  actionButton: {
    marginTop: 12,
  },
  resultCard: {
    padding: 22,
    alignItems: 'center',
    marginBottom: 22,
  },
  resultTitle: {
    color: '#10251f',
    fontSize: 21,
    fontWeight: '900',
    marginTop: 9,
  },
  resultScore: {
    color: '#176b4b',
    fontSize: 36,
    fontWeight: '900',
    marginTop: 4,
  },
  resultDescription: {
    color: '#64756e',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 3,
  },
  sectionTitle: {
    color: '#10251f',
    fontSize: 17,
    fontWeight: '900',
    marginBottom: 10,
  },
  reviewCard: {
    padding: 14,
    marginBottom: 11,
  },
  reviewHeading: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reviewNumber: {
    color: '#64756e',
    fontSize: 10,
    fontWeight: '800',
    marginLeft: 7,
  },
  reviewQuestion: {
    color: '#10251f',
    fontSize: 12,
    fontWeight: '800',
    lineHeight: 18,
    marginTop: 8,
  },
  reviewAnswer: {
    color: '#40534b',
    fontSize: 11,
    lineHeight: 17,
    marginTop: 7,
  },
  reviewCorrect: {
    color: '#176b4b',
    fontSize: 11,
    lineHeight: 17,
    fontWeight: '700',
    marginTop: 4,
  },
  reviewExplanation: {
    color: '#64756e',
    fontSize: 10,
    lineHeight: 16,
    marginTop: 7,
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
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 6,
  },
});
