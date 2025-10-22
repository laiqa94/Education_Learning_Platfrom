'use client';

import { useState, useTransition } from 'react';
import type { Lesson, QuizQuestion } from '@/lib/types';
import { getRealTimeFeedback } from '@/app/lessons/actions';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Lightbulb, CheckCircle2, XCircle, Loader2, RotateCw, Trophy } from 'lucide-react';

type FeedbackState = {
  isCorrect: boolean;
  feedback: string;
  correctedAnswer?: string;
  explanation?: string;
} | null;

export function Quiz({ lesson }: { lesson: Lesson }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<Record<string, FeedbackState>>({});
  const [isPending, startTransition] = useTransition();
  const [quizFinished, setQuizFinished] = useState(false);
  const [score, setScore] = useState(0);

  const currentQuestion = lesson.quiz[currentQuestionIndex];
  const selectedOption = selectedAnswers[currentQuestion.id];
  const currentFeedback = feedback[currentQuestion.id];

  const handleAnswerSubmit = () => {
    if (!selectedOption) return;

    const isCorrect = selectedOption === currentQuestion.correctAnswer;
    
    startTransition(async () => {
      const result = await getRealTimeFeedback({
        lessonContent: lesson.content,
        studentAnswer: selectedOption,
        studentContext: `The student is answering the question: "${currentQuestion.question}". The correct answer is "${currentQuestion.correctAnswer}".`
      });

      if (result.success && result.data) {
        setFeedback(prev => ({
          ...prev,
          [currentQuestion.id]: {
            isCorrect,
            feedback: result.data.feedback,
            correctedAnswer: result.data.correctedAnswer,
            explanation: result.data.explanation
          }
        }));
      } else {
         // Fallback feedback if AI fails
        setFeedback(prev => ({
          ...prev,
          [currentQuestion.id]: {
            isCorrect,
            feedback: isCorrect ? 'Great job!' : 'Not quite. The correct answer is different.',
            correctedAnswer: currentQuestion.correctAnswer,
            explanation: isCorrect ? 'You have a good understanding of the material.' : `The selected answer was incorrect. Try reviewing the lesson content about this topic.`
          }
        }));
      }
    });
  };

  const handleNextQuestion = () => {
    if (currentFeedback?.isCorrect) {
      setScore(prev => prev + 1);
    }

    if (currentQuestionIndex < lesson.quiz.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Quiz finished logic
      setQuizFinished(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setFeedback({});
    setQuizFinished(false);
    setScore(0);
  };

  const isLastQuestion = currentQuestionIndex === lesson.quiz.length - 1;

  if (quizFinished) {
    const finalScore = currentFeedback?.isCorrect ? score + 1 : score;
    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Quiz Complete!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 text-center">
            <Trophy className="h-16 w-16 mx-auto text-accent"/>
            <p className="text-lg">You scored {finalScore} out of {lesson.quiz.length}!</p>
            <Button onClick={handleRestartQuiz}>
                <RotateCw className="mr-2 h-4 w-4" />
                Restart Quiz
            </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Check your understanding</CardTitle>
        <CardDescription>Question {currentQuestionIndex + 1} of {lesson.quiz.length}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <p className="font-semibold text-lg">{currentQuestion.question}</p>
        <RadioGroup
          value={selectedOption}
          onValueChange={(value) => setSelectedAnswers(prev => ({ ...prev, [currentQuestion.id]: value }))}
          disabled={!!currentFeedback || isPending}
        >
          {currentQuestion.options.map((option) => (
            <div key={option} className="flex items-center space-x-2">
              <RadioGroupItem value={option} id={`${currentQuestion.id}-${option}`} />
              <Label htmlFor={`${currentQuestion.id}-${option}`} className="text-base">{option}</Label>
            </div>
          ))}
        </RadioGroup>

        {currentFeedback && (
          <Alert variant={currentFeedback.isCorrect ? 'default' : 'destructive'} className={`${currentFeedback.isCorrect ? 'bg-green-100/80 dark:bg-green-900/20 border-green-200 dark:border-green-800' : ''}`}>
            {currentFeedback.isCorrect ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
            <AlertTitle>{currentFeedback.isCorrect ? 'Correct!' : 'Not quite...'}</AlertTitle>
            <AlertDescription className="space-y-2">
              <p>{currentFeedback.feedback}</p>
              {currentFeedback.explanation && <p className="text-sm"><strong>Explanation:</strong> {currentFeedback.explanation}</p>}
            </AlertDescription>
          </Alert>
        )}

        <div className="flex justify-end gap-2">
          {!currentFeedback ? (
            <Button onClick={handleAnswerSubmit} disabled={!selectedOption || isPending}>
              {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Submit
            </Button>
          ) : (
            <Button onClick={handleNextQuestion} className="bg-accent text-accent-foreground hover:bg-accent/90">
              {isLastQuestion ? 'Finish Quiz' : 'Next Question'}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
