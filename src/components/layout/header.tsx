
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Home, Layers, User, HelpCircle, Shield, Menu, LogOut, LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import React, { useEffect } from 'react';
import { useAuth, AuthProvider } from '@/hooks/use-auth';

const navLinks = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/my-courses', label: 'My Courses', icon: Layers },
  { href: '/my-account', label: 'My Account', icon: User },
  { href: '/help', label: 'Help', icon: HelpCircle },
];

const adminLink = { href: '/admin', label: 'Admin', icon: Shield };

function HeaderContent() {
  const pathname = usePathname();
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);
  const { user, logout } = useAuth();
  
  const allLinks = user?.email === 'hashirwaqas909@gmail.com' ? [...navLinks, adminLink] : navLinks;

  const NavLink = ({ href, label, icon: Icon }: { href: string; label: string; icon: React.ElementType }) => (
    <Link href={href} passHref legacyBehavior>
      <a
        onClick={() => setIsSheetOpen(false)}
        className={cn(
          "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
          pathname === href
            ? "bg-accent text-accent-foreground"
            : "text-muted-foreground hover:bg-accent/50 hover:text-accent-foreground"
        )}
      >
        <Icon className="h-5 w-5" />
        <span>{label}</span>
      </a>
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2" passHref>
          <BookOpen className="h-7 w-7 text-primary" />
          <span className="text-xl font-bold font-headline text-foreground">
            CourseCentral
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-2">
          {allLinks.map((link) => (
             <Button key={link.href} asChild variant={pathname === link.href ? "secondary" : "ghost"}>
                <Link href={link.href}>
                    <link.icon className="mr-2 h-4 w-4" />
                    {link.label}
                </Link>
             </Button>
          ))}
          {user ? (
            <Button onClick={logout} variant="ghost">
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          ) : (
            <Button asChild>
              <Link href="/login">
                <LogIn className="mr-2 h-4 w-4" />
                Login
              </Link>
            </Button>
          )}
        </nav>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader className="sr-only">
                  <SheetTitle>Mobile Menu</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-4 py-6">
                <Link href="/" className="flex items-center gap-2 mb-4 px-3" passHref>
                  <BookOpen className="h-7 w-7 text-primary" />
                  <span className="text-xl font-bold font-headline text-foreground">
                    CourseCentral
                  </span>
                </Link>
                {allLinks.map((link) => (
                  <NavLink key={link.href} {...link} />
                ))}
                <div className="mt-4 px-3">
                  {user ? (
                    <Button onClick={() => { logout(); setIsSheetOpen(false); }} className="w-full">
                       <LogOut className="mr-2 h-4 w-4" />
                       Logout
                    </Button>
                  ) : (
                    <Button asChild className="w-full">
                        <Link href="/login">
                           <LogIn className="mr-2 h-4 w-4" />
                            Login
                        </Link>
                    </Button>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

export function Header() {
    return (
        <AuthProvider>
            <HeaderContent />
        </AuthProvider>
    )
}
