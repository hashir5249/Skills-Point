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
import { Badge } from '@/components/ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import type { Course, UserCourse } from '@/lib/types';
import { CheckCircle, Clock, PlayCircle, Video } from 'lucide-react';

interface CourseAccessCardProps {
  course: Course;
  userCourse: UserCourse;
}

export function CourseAccessCard({ course, userCourse }: CourseAccessCardProps) {
  const isApproved = userCourse.status === 'approved';

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-lg">
       <CardHeader className="flex flex-row items-start gap-4 p-4">
        <div className="relative h-24 w-24 shrink-0">
          <Image
            src={course.imageUrl}
            alt={course.title}
            fill
            className="object-cover rounded-md"
            data-ai-hint={course.dataAiHint}
          />
        </div>
        <div className="flex-grow">
          <div className="flex justify-between items-start">
            <CardTitle className="font-headline text-xl mb-1">{course.title}</CardTitle>
            <Badge variant={isApproved ? 'default' : 'secondary'} className="capitalize shrink-0">
              {isApproved ? <CheckCircle className="mr-1 h-3 w-3" /> : <Clock className="mr-1 h-3 w-3" />}
              {userCourse.status}
            </Badge>
          </div>
          <CardDescription className="text-sm">{course.description}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-4 pt-0">
        <Accordion type="single" collapsible disabled={!isApproved}>
          <AccordionItem value="item-1">
            <AccordionTrigger disabled={!isApproved} className="text-sm font-semibold">
                Course Content
            </AccordionTrigger>
            <AccordionContent>
              <ul className="space-y-3 mt-2">
                {course.modules.map((module) => (
                  <li key={module.id}>
                    <p className="font-semibold text-sm">{module.title}</p>
                    <ul className="pl-4 mt-2 space-y-2 border-l">
                      {module.lessons.map((lesson) => (
                        <li key={lesson.id} className="text-sm text-muted-foreground flex items-center justify-between">
                          <span>{lesson.title}</span>
                          {lesson.videoUrl && (
                            <a href={lesson.videoUrl} target="_blank" rel="noopener noreferrer" className='text-primary hover:underline'>
                                <Video className="h-4 w-4" />
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
      <CardFooter className="bg-muted/50 p-4">
        <Button className="w-full" disabled={!isApproved}>
            <PlayCircle className="mr-2 h-4 w-4" />
            {isApproved ? "Access Course" : "Approval Pending"}
        </Button>
      </CardFooter>
    </Card>
  );
}
