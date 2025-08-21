
"use client";

import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Course } from '@/lib/types';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader>
        <div className="relative h-48 w-full mb-4">
            <Image
                src={course.imageUrl}
                alt={course.title}
                fill
                className="object-cover rounded-t-lg"
                data-ai-hint={course.dataAiHint}
            />
        </div>
        <CardTitle className="font-headline text-2xl">{course.title}</CardTitle>
        <CardDescription>{course.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
      </CardContent>
      <CardFooter className="flex justify-between items-center bg-muted/50 p-4">
        <p className="text-2xl font-bold text-primary">
          PKR {course.price}
        </p>
        <Button asChild>
          <Link href={`/courses/${course.id}`}>
            Buy Now
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
