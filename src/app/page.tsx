
"use client";

import { CourseCard } from '@/components/course-card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useAppContext } from '@/hooks/use-app-context';

export default function Home() {
  const { courses } = useAppContext();
  
  return (
    <div className="space-y-16">
      <section className="text-center py-16 md:py-24 lg:py-32 bg-card rounded-lg shadow-sm">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-headline tracking-tight text-primary">
            Welcome to Skills Point
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
            Unlock your potential with our expertly crafted courses. Learn, grow, and achieve your goals with us.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button size="lg">
              Explore Courses
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold font-headline text-center mb-12">
          Our Courses
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>
    </div>
  );
}

    