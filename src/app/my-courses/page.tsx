"use client";

import { CourseAccessCard } from "@/components/course-access-card";
import { Layers, Frown } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useEffect, useState } from "react";
import type { UserCourse } from "@/lib/types";
import { useCourses } from "@/hooks/use-courses";

export default function MyCoursesPage() {
  const { user } = useAuth();
  const [userCourses, setUserCourses] = useState<UserCourse[]>([]);
  const { courses } = useCourses();

  useEffect(() => {
    // In a real app, you would fetch the user's courses from a database
    // after they have logged in.
    if (user) {
        // Mocking fetched courses for the logged-in user
        setUserCourses([
            { courseId: 'c1', purchaseDate: '2023-10-15', status: 'approved' },
            { courseId: 'c2', purchaseDate: '2023-11-01', status: 'pending' },
        ]);
    } else {
        setUserCourses([]);
    }
  }, [user]);

  if (!user) {
    return (
         <div className="flex flex-col items-center justify-center text-center py-20 bg-card rounded-lg shadow-sm">
            <Frown className="h-16 w-16 text-muted-foreground" />
            <h2 className="mt-4 text-2xl font-headline font-semibold">Please Log In</h2>
            <p className="mt-2 text-muted-foreground">You need to be logged in to see your courses.</p>
        </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Layers className="h-8 w-8 text-primary" />
        <h1 className="text-4xl font-bold font-headline">My Courses</h1>
      </div>

      {userCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {userCourses.map((userCourse) => {
            const course = courses.find((c) => c.id === userCourse.courseId);
            // This is just for mock data, in a real app you would probably fetch course details along with user courses
            if (!course) {
                return (
                    <div key={userCourse.courseId} className="p-4 border rounded-lg bg-card text-card-foreground">
                        <p className="font-semibold">Awaiting Course Details...</p>
                        <p className="text-sm text-muted-foreground">Status: {userCourse.status}</p>
                    </div>
                )
            };
            return (
              <CourseAccessCard
                key={course.id}
                course={course}
                userCourse={userCourse}
              />
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-20 bg-card rounded-lg shadow-sm">
            <Frown className="h-16 w-16 text-muted-foreground" />
            <h2 className="mt-4 text-2xl font-headline font-semibold">No Courses Yet</h2>
            <p className="mt-2 text-muted-foreground">You haven't purchased any courses. Start your learning journey today!</p>
        </div>
      )}
    </div>
  );
}
