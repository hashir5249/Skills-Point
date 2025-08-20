
"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Course } from '@/lib/types';
import { COURSES as MOCK_COURSES } from '@/lib/mock-data';

type CourseContextType = {
    courses: Course[];
    setCourses: React.Dispatch<React.SetStateAction<Course[]>>;
};

const CourseContext = createContext<CourseContextType | undefined>(undefined);

export function CourseProvider({ children }: { children: ReactNode }) {
    const [courses, setCourses] = useState<Course[]>(MOCK_COURSES);

    return (
        <CourseContext.Provider value={{ courses, setCourses }}>
            {children}
        </CourseContext.Provider>
    );
}

export function useCourses() {
    const context = useContext(CourseContext);
    if (context === undefined) {
        throw new Error('useCourses must be used within a CourseProvider');
    }
    return context;
}

    