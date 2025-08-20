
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
import { ArrowRight, Banknote, CreditCard, Smartphone } from 'lucide-react';
import React, { useState } from 'react';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
    const { toast } = useToast();
    const { user } = useAuth();
    const router = useRouter();

    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handlePurchaseClick = () => {
        if (!user) {
            toast({
                title: "Login Required",
                description: "You need to be logged in to purchase a course.",
                variant: "destructive",
            });
            router.push('/login');
            return;
        }
        setIsDialogOpen(true);
    }
    
    const handleWhatsAppRedirect = () => {
        const message = `Hello! I'm interested in purchasing the "${course.title}" course for $${course.price}.`;
        const whatsappUrl = `https://wa.me/923298937732?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
        setIsDialogOpen(false);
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
      </CardContent>
      <CardFooter className="flex justify-between items-center bg-muted/50 p-4">
        <p className="text-2xl font-bold text-primary">
          ${course.price}
        </p>
        <AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <AlertDialogTrigger asChild>
            <Button onClick={handlePurchaseClick}>
              Buy Now
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Contact Us to Purchase</AlertDialogTitle>
                    <AlertDialogDescription>
                        To complete your purchase of <span className="font-bold text-primary">"{course.title}"</span> for <span className="font-bold text-primary">${course.price}</span>, please contact us directly on WhatsApp. We will guide you through the payment process.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleWhatsAppRedirect}>Continue to WhatsApp</AlertDialogAction>
                </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardFooter>
    </Card>
  );
}

    