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
import { ArrowRight, Banknote, CreditCard } from 'lucide-react';
import React from 'react';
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
        <p className="text-2xl font-bold text-primary">
          ${course.price}
        </p>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button>
              Buy Now
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Complete Your Purchase</AlertDialogTitle>
              <AlertDialogDescription>
                To finalize your purchase, please transfer the course fee to the following account.
                Your course access will be approved once payment is confirmed.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="my-4 space-y-4">
                <div className="p-4 rounded-lg border bg-card-background">
                    <h3 className="font-semibold mb-2 flex items-center gap-2"><Banknote/> Bank Transfer</h3>
                    <p className="text-sm text-muted-foreground">IBAN:</p>
                    <p className="font-mono bg-muted p-2 rounded-md text-sm">PK21SADA0000003298937732</p>
                </div>
                <div className="p-4 rounded-lg border bg-card-background">
                    <h3 className="font-semibold mb-2 flex items-center gap-2"><CreditCard/> Other Options</h3>
                     <p className="text-sm text-muted-foreground">For Jazzcash, Easypaisa, or Card payments, please contact support.</p>
                </div>
            </div>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handlePurchase}>I've Paid</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardFooter>
    </Card>
  );
}
