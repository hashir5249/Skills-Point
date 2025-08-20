
"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/use-auth";
import { UserPlus } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { useAppContext } from "@/hooks/use-app-context";

export default function SignupPage() {
  const router = useRouter();
  const { login } = useAuth();
  const { users, setUsers } = useAppContext();
  const { toast } = useToast();

  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const handleSignup = () => {
    if (!name || !email || !password) {
      toast({
        title: "Missing Information",
        description: "Please fill out all fields.",
        variant: "destructive",
      });
      return;
    }
    
    const userExists = users.some(u => u.email === email);
    if (userExists) {
        toast({
            title: "Sign-up Failed",
            description: "An account with this email already exists.",
            variant: "destructive",
        });
        return;
    }

    const newUser = { name, email, courses: [] };
    setUsers([...users, newUser]);
    
    // In a real app, the password would be securely hashed and stored.
    
    login({ name, email });
    toast({
        title: "Account Created!",
        description: "Welcome to Skills Point! You are now logged in.",
    });
    router.push('/');
  };

  return (
    <div className="flex items-center justify-center py-12">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-headline">Create an Account</CardTitle>
          <CardDescription>
            Enter your details below to create your account.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" placeholder="John Doe" required value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="m@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
        </CardContent>
        <CardFooter className="flex-col gap-4">
          <Button className="w-full" onClick={handleSignup}>
            <UserPlus className="mr-2 h-4 w-4" />
            Sign Up
          </Button>
           <div className="text-sm text-center text-muted-foreground">
            Already have an account?{" "}
            <Button variant="link" asChild className="p-0 h-auto">
              <Link href="/login">Log in</Link>
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}

    