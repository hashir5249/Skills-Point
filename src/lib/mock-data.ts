
import { Course, PurchaseRequest, User, Banner } from './types';

export const COURSES: Course[] = [
    {
        id: 'c1',
        title: 'Advanced React Patterns',
        description: 'Dive deep into React patterns for scalable applications.',
        longDescription: 'This course covers advanced topics like render props, higher-order components, and performance optimization techniques to build enterprise-level React applications.',
        price: 10000,
        imageUrl: 'https://placehold.co/600x400.png',
        dataAiHint: 'react code',
        modules: [
            { id: 'm1', title: 'Introduction to Advanced Patterns', lessons: [{ id: 'l1', title: 'Course Overview', videoUrl: '' }, { id: 'l2', title: 'Setup and Tooling', videoUrl: '' }] },
            { id: 'm2', title: 'Higher-Order Components (HOCs)', lessons: [{ id: 'l3', title: 'Understanding HOCs', videoUrl: '' }, { id: 'l4', title: 'Building a HOC', videoUrl: '' }] }
        ]
    },
    {
        id: 'c2',
        title: 'Mastering Next.js',
        description: 'Build full-stack applications with the most popular React framework.',
        longDescription: 'Learn everything from the fundamentals of Next.js to advanced features like server components, server actions, and deploying your application to production.',
        price: 12000,
        imageUrl: 'https://placehold.co/600x400.png',
        dataAiHint: 'nextjs logo',
        modules: [
             { id: 'm1', title: 'Getting Started with Next.js', lessons: [{ id: 'l1', title: 'What is Next.js?', videoUrl: '' }, { id: 'l2', title: 'Pages and Routing', videoUrl: '' }] },
             { id: 'm2', title: 'Data Fetching', lessons: [{ id: 'l3', title: 'Static & Server-side Rendering', videoUrl: '' }] }
        ]
    },
    {
        id: 'c3',
        title: 'Tailwind CSS From Scratch',
        description: 'Rapidly build modern websites without ever leaving your HTML.',
        longDescription: 'A comprehensive guide to the utility-first CSS framework. Go from beginner to expert, learning how to customize your design system and build responsive interfaces.',
        price: 8000,
        imageUrl: 'https://placehold.co/600x400.png',
        dataAiHint: 'tailwind css',
        modules: [
            { id: 'm1', title: 'Core Concepts', lessons: [{ id: 'l1', title: 'Utility-First Fundamentals', videoUrl: '' }] },
            { id: 'm2', title: 'Responsive Design', lessons: [{ id: 'l2', title: 'Mobile-First with Breakpoints', videoUrl: '' }] }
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

export const MOCK_BANNERS: Banner[] = [
    {
        id: 'b1',
        title: 'Welcome to Skills Point',
        imageUrl: 'https://placehold.co/1200x400.png',
        dataAiHint: 'learning goals',
        buttonText: 'Explore Courses',
        buttonLink: '#courses'
    },
    {
        id: 'b2',
        title: 'Unlock Your Potential',
        imageUrl: 'https://placehold.co/1200x400.png',
        dataAiHint: 'achieve potential',
        buttonText: 'Learn More',
        buttonLink: '/help'
    }
]
    
