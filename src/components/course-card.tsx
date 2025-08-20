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
import { Input } from './ui/input';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
    const { toast } = useToast()
    const [step, setStep] = useState(1); // 1: Select Method, 2: Enter ID
    const [paymentMethod, setPaymentMethod] = useState("bank");
    const [transactionId, setTransactionId] = useState("");
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handlePurchaseRequest = () => {
        if (!transactionId.trim()) {
            toast({
                title: "Transaction ID Required",
                description: "Please enter a valid transaction ID.",
                variant: "destructive",
            });
            return;
        }
        
        // In a real app, you would save this request to your backend.
        console.log(`Purchase Request: Course "${course.title}", Method: ${paymentMethod}, TxID: ${transactionId}`);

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
        {/* Additional content can go here if needed */}
      </CardContent>
      <CardFooter className="flex justify-between items-center bg-muted/50 p-4">
        <p className="text-2xl font-bold text-primary">
          ${course.price}
        </p>
        <AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <AlertDialogTrigger asChild>
            <Button>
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
                        Select your payment method and send the course fee. Click "Continue" after making the payment.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <div className="my-4 space-y-4">
                    <RadioGroup defaultValue="bank" onValueChange={setPaymentMethod}>
                        <Label className="font-semibold mb-2 flex items-center gap-2"><Banknote/> Bank Transfer</Label>
                        <div className="pl-4">
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="bank" id="bank" />
                                <Label htmlFor="bank">Use Bank Transfer</Label>
                            </div>
                            {paymentMethod === 'bank' && <div className="mt-2 pl-2 border-l-2 border-primary ml-2">{paymentDetails.bank}</div>}
                        </div>
                         <Label className="font-semibold mb-2 flex items-center gap-2 pt-2"><Smartphone/> Mobile Wallet</Label>
                        <div className="pl-4">
                             <div className="flex items-center space-x-2">
                                <RadioGroupItem value="jazzcash" id="jazzcash" />
                                <Label htmlFor="jazzcash">Jazzcash</Label>
                            </div>
                             {paymentMethod === 'jazzcash' && <div className="mt-2 pl-2 border-l-2 border-primary ml-2">{paymentDetails.jazzcash}</div>}
                             <div className="flex items-center space-x-2 mt-2">
                                <RadioGroupItem value="easypaisa" id="easypaisa" />
                                <Label htmlFor="easypaisa">Easypaisa</Label>
                            </div>
                             {paymentMethod === 'easypaisa' && <div className="mt-2 pl-2 border-l-2 border-primary ml-2">{paymentDetails.easypaisa}</div>}
                        </div>
                         <Label className="font-semibold mb-2 flex items-center gap-2 pt-2"><CreditCard/> Credit/Debit Card</Label>
                        <div className="pl-4">
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="card" id="card" />
                                <Label htmlFor="card">Use Card</Label>
                            </div>
                             {paymentMethod === 'card' && <div className="mt-2 pl-2 border-l-2 border-primary ml-2">{paymentDetails.card}</div>}
                        </div>
                    </RadioGroup>
                </div>
                <AlertDialogFooter>
                    <AlertDialogCancel onClick={() => setIsDialogOpen(false)}>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => setStep(2)}>Continue</AlertDialogAction>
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