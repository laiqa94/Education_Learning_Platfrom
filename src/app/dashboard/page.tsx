
'use client';

import dynamic from 'next/dynamic';
import { Activity, BookCheck, Target } from 'lucide-react';

import type { Stat } from '@/lib/types';
import { progressData, courses } from '@/lib/data';
import { AppLayout } from '@/components/layout/AppLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { CourseCard } from '@/components/lessons/CourseCard';
import { Skeleton } from '@/components/ui/skeleton';

const ProgressChart = dynamic(() => import('@/components/dashboard/ProgressChart').then(mod => mod.ProgressChart), {
  ssr: false,
  loading: () => <Skeleton className="h-[300px] w-full" />,
});

export default function DashboardPage() {
  const stats: Stat[] = [
    {
      label: 'Courses in Progress',
      value: courses.filter((c) => c.progress > 0 && c.progress < 100).length.toString(),
      icon: Activity,
    },
    {
      label: 'Completed Lessons',
      value: '12',
      icon: BookCheck,
    },
    {
      label: 'Average Score',
      value: '88%',
      icon: Target,
    },
  ];

  const inProgressCourses = courses.filter((c) => c.progress > 0 && c.progress < 100).slice(0, 2);

  return (
    <AppLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight">
            Welcome back, Alex!
          </h1>
          <p className="text-muted-foreground">
            Here's a snapshot of your learning journey.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
             <ProgressChart data={progressData} />
          </div>
          <div className="lg:col-span-2 flex flex-col gap-4">
             <h2 className="font-headline text-xl font-semibold">Continue Learning</h2>
            {inProgressCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
