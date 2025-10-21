import Image from 'next/image';
import Link from 'next/link';

import type { Course } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

export function CourseCard({ course }: { course: Course }) {
  return (
    <Link href={`/lessons/${course.id}`}>
        <Card className="h-full flex flex-col hover:shadow-lg transition-shadow duration-300">
        <CardHeader className="p-0">
            <div className="relative h-40 w-full">
            <Image
                src={course.imageUrl}
                alt={course.title}
                fill
                className="object-cover rounded-t-lg"
                data-ai-hint={course.imageHint}
            />
            </div>
        </CardHeader>
        <CardContent className="flex-grow p-4">
            <p className="text-sm font-medium text-primary">{course.category}</p>
            <CardTitle className="text-lg font-headline mt-1">{course.title}</CardTitle>
            <CardDescription className="mt-2 text-sm">{course.description}</CardDescription>
        </CardContent>
        <CardFooter className="p-4 pt-0">
            {course.progress > 0 ? (
            <div className="w-full">
                <Progress value={course.progress} className="w-full h-2" />
                <p className="text-xs text-muted-foreground mt-2">{course.progress}% complete</p>
            </div>
            ) : (
                <Button variant="outline" className="w-full bg-transparent border-primary text-primary hover:bg-primary/10 hover:text-primary">
                    Start Learning
                </Button>
            )}
        </CardFooter>
        </Card>
    </Link>
  );
}
