
import { Course, PurchaseRequest, User } from './types';

export const COURSES: Course[] = [
    {
        id: 'c1',
        title: 'Advanced React Patterns',
        description: 'Dive deep into React patterns for scalable applications.',
        longDescription: 'This course covers advanced topics like render props, higher-order components, and performance optimization techniques to build enterprise-level React applications.',
        price: 99.99,
        imageUrl: 'https://placehold.co/600x400.png',
        dataAiHint: 'react code',
        videoUrl: '/videos/react-advanced.mp4',
        modules: [
            { id: 'm1', title: 'Introduction to Advanced Patterns', lessons: [{ id: 'l1', title: 'Course Overview', duration: '5:30' }, { id: 'l2', title: 'Setup and Tooling', duration: '12:15' }] },
            { id: 'm2', title: 'Higher-Order Components (HOCs)', lessons: [{ id: 'l3', title: 'Understanding HOCs', duration: '15:00' }, { id: 'l4', title: 'Building a HOC', duration: '25:45' }] }
        ]
    },
    {
        id: 'c2',
        title: 'Mastering Next.js',
        description: 'Build full-stack applications with the most popular React framework.',
        longDescription: 'Learn everything from the fundamentals of Next.js to advanced features like server components, server actions, and deploying your application to production.',
        price: 129.99,
        imageUrl: 'https://placehold.co/600x400.png',
        dataAiHint: 'nextjs logo',
        videoUrl: '/videos/nextjs-mastery.mp4',
        modules: [
             { id: 'm1', title: 'Getting Started with Next.js', lessons: [{ id: 'l1', title: 'What is Next.js?', duration: '8:00' }, { id: 'l2', title: 'Pages and Routing', duration: '18:30' }] },
             { id: 'm2', title: 'Data Fetching', lessons: [{ id: 'l3', title: 'Static & Server-side Rendering', duration: '22:10' }] }
        ]
    },
    {
        id: 'c3',
        title: 'Tailwind CSS From Scratch',
        description: 'Rapidly build modern websites without ever leaving your HTML.',
        longDescription: 'A comprehensive guide to the utility-first CSS framework. Go from beginner to expert, learning how to customize your design system and build responsive interfaces.',
        price: 79.99,
        imageUrl: 'https://placehold.co/600x400.png',
        dataAiHint: 'tailwind css',
        videoUrl: '/videos/tailwind-from-scratch.mp4',
        modules: [
            { id: 'm1', title: 'Core Concepts', lessons: [{ id: 'l1', title: 'Utility-First Fundamentals', duration: '10:00' }] },
            { id: 'm2', title: 'Responsive Design', lessons: [{ id: 'l2', title: 'Mobile-First with Breakpoints', duration: '19:00' }] }
        ]
    }
];

export const MOCK_USERS: User[] = [
    { 
        name: 'Admin User', 
        email: 'hashirwaqas909@gmail.com', 
        courses: [] 
    },
    { name: 'Alice Johnson', email: 'alice@example.com', courses: [] },
    { name: 'Bob Smith', email: 'bob@example.com', courses: [] },
    { name: 'Charlie Brown', email: 'charlie@example.com', courses: [] },
];
  

export const MOCK_PURCHASE_REQUESTS: PurchaseRequest[] = [
    { id: 'req2', userId: 'u4', userName: 'Diana Prince', userEmail: 'diana@example.com', courseId: 'c1', courseName: 'Advanced React Patterns', requestDate: '2023-12-05' },
];

export const MOCK_USER: User = {
    name: 'Alex Doe',
    email: 'alex.doe@example.com',
    courses: [],
};

    