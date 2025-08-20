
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
import type { Course, PurchaseRequest } from '@/lib/types';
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
import { Input } from './ui/input';
import { useAppContext } from '@/hooks/use-app-context';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
    const { toast } = useToast();
    const { user } = useAuth();
    const router = useRouter();
    const { requests, setRequests } = useAppContext();

    const [step, setStep] = useState(1);
    const [paymentMethod, setPaymentMethod] = useState("bank");
    const [transactionId, setTransactionId] = useState("");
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

    const handlePurchaseRequest = () => {
        if (!transactionId.trim()) {
            toast({
                title: "Transaction ID Required",
                description: "Please enter a valid transaction ID.",
                variant: "destructive",
            });
            return;
        }
        
        // This check is redundant if handlePurchaseClick is used, but good for safety
        if (!user) {
            console.error("User not found for purchase request");
            return;
        }
        
        const newRequest: PurchaseRequest = {
            id: `req${Date.now()}`,
            userId: user.email, // Using email as a unique ID for this prototype
            userName: user.name,
            userEmail: user.email,
            courseId: course.id,
            courseName: course.title,
            requestDate: new Date().toISOString().split('T')[0],
        };

        setRequests([...requests, newRequest]);

        toast({
            title: "Request Sent!",
            description: `Your purchase request for "${course.title}" has been sent for approval.`,
            variant: "default",
        })

        // Reset state and close dialog
        setIsDialogOpen(false);
        setTimeout(() => {
            setStep(1);
            setTransactionId("");
            setPaymentMethod("bank");
        }, 300); // Delay to allow dialog to close smoothly
    }
    
    const paymentDetails: { [key: string]: React.ReactNode } = {
        bank: (
            <div>
                <p className="text-sm text-muted-foreground">IBAN:</p>
                <p className="font-mono bg-muted p-2 rounded-md text-sm">PK21SADA0000003298937732</p>
            </div>
        ),
        jazzcash: (
            <div>
                <p className="text-sm text-muted-foreground">Account Number:</p>
                <p className="font-mono bg-muted p-2 rounded-md text-sm">+92 329 8937732</p>
            </div>
        ),
        easypaisa: (
             <div>
                <p className="text-sm text-muted-foreground">Account Number:</p>
                <p className="font-mono bg-muted p-2 rounded-md text-sm">+92 329 8937732</p>
            </div>
        ),
        card: (
            <div>
                 <p className="text-sm text-muted-foreground">For card payments, please contact support via WhatsApp.</p>
            </div>
        )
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
            {step === 1 && (
                <>
                <AlertDialogHeader>
                    <AlertDialogTitle>Complete Your Purchase</AlertDialogTitle>
                    <AlertDialogDescription>
                        Select your payment method and send the course fee of <span className="font-bold text-primary">${course.price}</span>. Click "Continue" after making the payment.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <div className="my-4 space-y-4">
                    <RadioGroup defaultValue="bank" onValueChange={setPaymentMethod}>
                        <Label className="font-semibold mb-2 flex items-center gap-2"><Banknote/> Bank Transfer</Label>
                        <div className="pl-4">
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="bank" id="bank" />
                                <Label htmlFor="bank" className="font-normal cursor-pointer">Use Bank Transfer</Label>
                            </div>
                            {paymentMethod === 'bank' && <div className="mt-2 pl-2 border-l-2 border-primary ml-2">{paymentDetails.bank}</div>}
                        </div>
                         <Label className="font-semibold mb-2 flex items-center gap-2 pt-2"><Smartphone/> Mobile Wallet</Label>
                        <div className="pl-4 space-y-2">
                             <div className="flex items-center space-x-2">
                                <RadioGroupItem value="jazzcash" id="jazzcash" />
                                <Label htmlFor="jazzcash" className="font-normal cursor-pointer">Jazzcash</Label>
                            </div>
                             {paymentMethod === 'jazzcash' && <div className="mt-2 pl-2 border-l-2 border-primary ml-2">{paymentDetails.jazzcash}</div>}
                             <div className="flex items-center space-x-2">
                                <RadioGroupItem value="easypaisa" id="easypaisa" />
                                <Label htmlFor="easypaisa" className="font-normal cursor-pointer">Easypaisa</Label>
                            </div>
                             {paymentMethod === 'easypaisa' && <div className="mt-2 pl-2 border-l-2 border-primary ml-2">{paymentDetails.easypaisa}</div>}
                        </div>
                         <Label className="font-semibold mb-2 flex items-center gap-2 pt-2"><CreditCard/> Credit/Debit Card</Label>
                        <div className="pl-4">
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="card" id="card" />
                                <Label htmlFor="card" className="font-normal cursor-pointer">Use Card</Label>
                            </div>
                             {paymentMethod === 'card' && <div className="mt-2 pl-2 border-l-2 border-primary ml-2">{paymentDetails.card}</div>}
                        </div>
                    </RadioGroup>
                </div>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => setStep(2)} disabled={paymentMethod === 'card'}>Continue</AlertDialogAction>
                </AlertDialogFooter>
                </>
            )}

            {step === 2 && (
                 <>
                <AlertDialogHeader>
                    <AlertDialogTitle>Submit Transaction ID</AlertDialogTitle>
                    <AlertDialogDescription>
                       Your course access will be approved once payment is confirmed.
                       <span className="text-destructive font-semibold block mt-2">Please paste your transaction ID below.</span>
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <div className="my-4">
                    <Label htmlFor='tx-id'>Transaction ID</Label>
                    <Input id="tx-id" placeholder="e.g. 123456789" value={transactionId} onChange={e => setTransactionId(e.target.value)} />
                </div>
                <AlertDialogFooter>
                    <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
                    <AlertDialogAction onClick={handlePurchaseRequest}>Submit Request</AlertDialogAction>
                </AlertDialogFooter>
                </>
            )}
          </AlertDialogContent>
        </AlertDialog>
      </CardFooter>
    </Card>
  );
}

    