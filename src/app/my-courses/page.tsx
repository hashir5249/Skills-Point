import { CourseAccessCard } from "@/components/course-access-card";
import { COURSES, MOCK_USER } from "@/lib/mock-data";
import { Layers, Frown } from "lucide-react";

export default function MyCoursesPage() {
  const userCourses = MOCK_USER.courses;

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Layers className="h-8 w-8 text-primary" />
        <h1 className="text-4xl font-bold font-headline">My Courses</h1>
      </div>

      {userCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {userCourses.map((userCourse) => {
            const course = COURSES.find((c) => c.id === userCourse.courseId);
            if (!course) return null;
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
