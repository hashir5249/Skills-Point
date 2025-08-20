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
import { useToast } from "@/hooks/use-toast";
import type { Course } from '@/lib/types';
import { ArrowRight } from 'lucide-react';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
    const { toast } = useToast()

    const handlePurchase = () => {
        toast({
            title: "Request Sent!",
            description: `Your purchase request for "${course.title}" has been sent for approval.`,
            variant: "default",
        })
    }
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
        {/* Additional content can go here if needed */}
      </CardContent>
      <CardFooter className="flex justify-between items-center bg-muted/50 p-4">
        <p className="text-2xl font-bold text-primary-foreground">
          ${course.price}
        </p>
        <Button onClick={handlePurchase}>
          Buy Now
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
