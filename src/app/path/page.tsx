'use client';

import { useState, useTransition } from 'react';
import type { FormEvent } from 'react';
import { Loader2, Wand2, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

import { getLearningPath } from './actions';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function PathPage() {
  const [interests, setInterests] = useState('');
  const [goals, setGoals] = useState('');
  const [learningPath, setLearningPath] = useState('');
  const [isPending, startTransition] = useTransition();

  // A more detailed and realistic assessment of the student's progress.
  const assessmentResults = `
    - Completed 60% of 'Algebra 101'.
    - Completed 25% of 'The History of Space Exploration'.
    - Completed 80% of 'Introduction to Python'.
    - Has not started 'Biology Basics'.
    - Average quiz score is 88%.
    - Shows strength in programming concepts and algebraic manipulation.
    - Needs improvement in historical dates and biological concepts.
  `;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLearningPath('');

    startTransition(async () => {
      const res = await getLearningPath({
        interests,
        learningGoals: goals,
        assessmentResults: assessmentResults, // Pass the detailed assessment results
      });

      if (res.success && res.data) {
        setLearningPath(res.data.learningPath);
      } else {
        setLearningPath('Sorry, there was an error generating your learning path. Please try again.');
      }
    });
  };

  return (
    <AppLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight">Personalized Learning Path</h1>
          <p className="text-muted-foreground">
            Tell us about your goals and we'll generate a custom learning path for you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Create Your Path</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="interests">Your Interests</Label>
                  <Input
                    id="interests"
                    value={interests}
                    onChange={(e) => setInterests(e.target.value)}
                    placeholder="e.g., space exploration, video games, sustainable energy"
                    disabled={isPending}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="goals">Learning Goals</Label>
                  <Textarea
                    id="goals"
                    value={goals}
                    onChange={(e) => setGoals(e.target.value)}
                    placeholder="e.g., I want to understand calculus to build a physics engine"
                    disabled={isPending}
                    rows={4}
                  />
                </div>
                <Button type="submit" disabled={isPending || !interests || !goals} className="w-full">
                  {isPending ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Wand2 className="mr-2 h-4 w-4" />
                  )}
                  Generate Path
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle>Your Custom Path</CardTitle>
              <CardDescription>Here's the plan our AI has crafted for you.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              {isPending && (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  <Loader2 className="h-8 w-8 animate-spin" />
                </div>
              )}
              {!isPending && !learningPath && (
                <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                  <Sparkles className="h-12 w-12 mb-4" />
                  <p>Your personalized learning path will appear here once generated.</p>
                </div>
              )}
              {learningPath && (
                 <div className="prose prose-sm dark:prose-invert max-w-none">
                    <ReactMarkdown>{learningPath}</ReactMarkdown>
                 </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
