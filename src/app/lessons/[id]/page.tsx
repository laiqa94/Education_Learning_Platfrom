import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft, Clock } from 'lucide-react';

import { courses } from '@/lib/data';
import { AppLayout } from '@/components/layout/AppLayout';
import { Quiz } from '@/components/lessons/Quiz';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function LessonPage({ params }: { params: { id: string } }) {
  const course = courses.find((c) => c.id === params.id);
  
  // For simplicity, we'll use the first lesson of the course.
  const lesson = course?.lessons[0];

  if (!course || !lesson) {
    notFound();
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-4xl w-full">
        <div className="mb-6">
          <Button variant="ghost" asChild>
            <Link href="/lessons" className="flex items-center gap-2 text-muted-foreground">
              <ChevronLeft className="h-4 w-4" />
              Back to Courses
            </Link>
          </Button>
        </div>
        
        <div className="grid gap-8">
            <Card>
                <CardHeader>
                    <CardDescription className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        <span>{lesson.duration} minute lesson</span>
                    </CardDescription>
                    <CardTitle className="font-headline text-3xl">{lesson.title}</CardTitle>
                    <p className="text-muted-foreground pt-2">From course: {course.title}</p>
                </CardHeader>
                <CardContent>
                    <p className="text-lg leading-relaxed">{lesson.content}</p>
                </CardContent>
            </Card>

            <Quiz lesson={lesson} />
        </div>
      </div>
    </AppLayout>
  );
}
