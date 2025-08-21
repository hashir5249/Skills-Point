
'use client';

import { useParams } from 'next/navigation';
import { useAppContext } from '@/hooks/use-app-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { ArrowLeft, BookOpen, Clock, Video, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';

export default function CourseDetailPage() {
  const { id } = useParams();
  const { courses } = useAppContext();
  const course = courses.find((c) => c.id === id);

  if (!course) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold">Course not found</h1>
        <p className="text-muted-foreground">
          The course you are looking for does not exist.
        </p>
        <Button asChild className="mt-4">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" /> Go back to courses
          </Link>
        </Button>
      </div>
    );
  }

  const handleWhatsAppRedirect = () => {
    const message = `Hello! I'm interested in purchasing the "${course.title}" course for PKR ${course.price}.`;
    const whatsappUrl = `https://wa.me/923451811267?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
        <Button variant="ghost" asChild className='mb-4'>
             <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to All Courses
            </Link>
        </Button>
      
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
            <Card>
                 <CardHeader>
                    <div className="relative h-64 w-full mb-4">
                        <Image
                            src={course.imageUrl}
                            alt={course.title}
                            layout="fill"
                            className="object-cover rounded-lg"
                            data-ai-hint={course.dataAiHint}
                        />
                    </div>
                    <CardTitle className="font-headline text-4xl">{course.title}</CardTitle>
                    <CardDescription className="text-lg">{course.description}</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{course.longDescription}</p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-headline text-2xl">
                        <BookOpen className="h-6 w-6 text-primary" />
                        Course Content
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-4">
                        {course.modules.map((module) => (
                        <li key={module.id} className="space-y-2">
                            <p className="font-semibold text-lg">{module.title}</p>
                            <ul className="pl-4 space-y-2 border-l-2 border-primary/20">
                            {module.lessons.map((lesson) => (
                                <li key={lesson.id} className="text-muted-foreground flex items-center gap-3">
                                   <Video className="h-4 w-4 text-primary" />
                                  <span>{lesson.title}</span>
                                </li>
                            ))}
                            </ul>
                        </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>

        <div className="md:col-span-1 space-y-4">
            <Card className="sticky top-24">
                <CardHeader>
                    <p className="text-4xl font-bold text-primary text-center">PKR {course.price}</p>
                </CardHeader>
                <CardContent>
                    <Button size="lg" className="w-full" onClick={handleWhatsAppRedirect}>
                        <MessageSquare className="mr-2 h-5 w-5" /> Buy via WhatsApp
                    </Button>
                </CardContent>
            </Card>
        </div>

      </div>
    </div>
  );
}
