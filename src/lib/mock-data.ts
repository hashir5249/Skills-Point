import { Course, PurchaseRequest, User } from './types';

export const COURSES: Course[] = [
    {
      id: 'c1',
      title: 'Advanced React Patterns',
      description: 'Master advanced techniques and patterns in React.',
      longDescription: 'In this course, you will dive deep into advanced React concepts such as render props, higher-order components, context API, and hooks. We also cover performance optimization and state management with Redux and MobX.',
      price: 199,
      imageUrl: 'https://placehold.co/600x400.png',
      dataAiHint: 'react patterns',
      modules: [
        { id: 'm1', title: 'Introduction to Advanced Patterns', lessons: [
            { id: 'l1', title: 'Course Overview', duration: '5 min' },
            { id: 'l2', title: 'Higher-Order Components (HOCs)', duration: '25 min' },
        ]},
        { id: 'm2', title: 'State Management', lessons: [
            { id: 'l3', title: 'Deep Dive into Context API', duration: '30 min' },
            { id: 'l4', title: 'Redux Fundamentals', duration: '45 min' },
        ]},
      ],
    },
    {
        id: 'c2',
        title: 'Next.js for Production',
        description: 'Build and deploy production-ready Next.js apps.',
        longDescription: 'Learn how to build scalable, high-performance applications with Next.js. This course covers everything from basic setup to advanced features like SSR, SSG, ISR, API routes, and authentication.',
        price: 249,
        imageUrl: 'https://placehold.co/600x400.png',
        dataAiHint: 'nextjs production',
        modules: [
            { id: 'm1', title: 'Getting Started', lessons: [
                { id: 'l1', title: 'What is Next.js?', duration: '10 min' },
                { id: 'l2', title: 'App Router vs Pages Router', duration: '20 min' },
            ]},
            { id: 'm2', title: 'Deployment', lessons: [
                { id: 'l3', title: 'Deploying to Vercel', duration: '25 min' },
                { id: 'l4', title: 'CI/CD Pipelines', duration: '35 min' },
            ]},
          ],
      },
  ];

export const MOCK_USERS: User[] = [
    { name: 'Alice Johnson', email: 'alice@example.com', courses: [{ courseId: 'c1', purchaseDate: '2023-11-20', status: 'approved' }] },
    { name: 'Bob Smith', email: 'bob@example.com', courses: [] },
    { name: 'Charlie Brown', email: 'charlie@example.com', courses: [{ courseId: 'c2', purchaseDate: '2023-12-01', status: 'pending' }] },
];
  

export const MOCK_PURCHASE_REQUESTS: PurchaseRequest[] = [
    { id: 'req1', userId: 'u3', userName: 'Charlie Brown', userEmail: 'charlie@example.com', courseId: 'c2', courseName: 'Next.js for Production', requestDate: '2023-12-01' },
    { id: 'req2', userId: 'u4', userName: 'Diana Prince', userEmail: 'diana@example.com', courseId: 'c1', courseName: 'Advanced React Patterns', requestDate: '2023-12-05' },
];

export const MOCK_USER: User = {
    name: 'Alex Doe',
    email: 'alex.doe@example.com',
    courses: [],
  };
