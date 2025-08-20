
"use client";

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/hooks/use-auth"
import { LogIn } from "lucide-react"
import { useRouter } from "next/navigation"
import React from "react"
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { useAppContext } from "@/hooks/use-app-context";

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuth()
  const { users } = useAppContext();
  const { toast } = useToast();
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")

  const handleLogin = () => {
    const userExists = users.find(u => u.email === email);

    if (!userExists) {
        toast({
            title: "Login Failed",
            description: "No account found with this email. Please sign up.",
            variant: "destructive",
        });
        return;
    }
    
    // In a real app, you would validate the password against a hash.
    // For this prototype, we'll just check if the user exists.
    login({ email, name: userExists.name });
    toast({
        title: "Login Successful",
        description: `Welcome back, ${userExists.name}!`,
    });
    router.push('/')
  }
  
  return (
    <div className="flex items-center justify-center py-12">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-headline">Login</CardTitle>
          <CardDescription>
            Enter your email below to login to your account.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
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
          <Button className="w-full" onClick={handleLogin}>
            <LogIn className="mr-2 h-4 w-4" />
            Sign in
          </Button>
          <div className="text-sm text-center text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Button variant="link" asChild className="p-0 h-auto">
              <Link href="/signup">Sign up</Link>
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}

    