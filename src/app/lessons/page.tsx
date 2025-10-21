import { AppLayout } from '@/components/layout/AppLayout';
import { CourseCard } from '@/components/lessons/CourseCard';
import { courses } from '@/lib/data';

export default function LessonsPage() {
  return (
    <AppLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight">
            Explore Courses
          </h1>
          <p className="text-muted-foreground">
            Expand your knowledge across a variety of subjects.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
