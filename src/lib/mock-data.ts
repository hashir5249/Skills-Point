import { Course, PurchaseRequest, User } from './types';

export const COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Modern Web Development',
    description: 'Master React, Next.js, and Tailwind CSS to build beautiful, fast websites.',
    longDescription: 'This comprehensive course covers everything you need to know about modern web development. From the fundamentals of HTML, CSS, and JavaScript to advanced topics in React, Next.js, and server-side rendering. You will build several real-world projects.',
    price: 49.99,
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'web development code',
    modules: [
      { id: 'm1-1', title: 'Introduction to React', lessons: [{ id: 'l1-1-1', title: 'What is React?', duration: '10m' }, { id: 'l1-1-2', title: 'Components and Props', duration: '25m' }] },
      { id: 'm1-2', title: 'State and Lifecycle', lessons: [{ id: 'l1-2-1', title: 'Managing State', duration: '30m' }, { id: 'l1-2-2', title: 'Lifecycle Methods', duration: '20m' }] },
    ],
  },
  {
    id: 'c2',
    title: 'UI/UX Design Fundamentals',
    description: 'Learn the principles of great design and create user-friendly interfaces.',
    longDescription: 'Dive into the world of User Interface and User Experience design. This course will teach you about color theory, typography, layout, user research, wireframing, and prototyping. By the end, you will be able to design intuitive and aesthetically pleasing digital products.',
    price: 79.99,
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'design wireframe',
    modules: [
      { id: 'm2-1', title: 'Design Principles', lessons: [{ id: 'l2-1-1', title: 'Contrast and Color', duration: '22m' }, { id: 'l2-1-2', title: 'Hierarchy and Layout', duration: '35m' }] },
      { id: 'm2-2', title: 'User Research', lessons: [{ id: 'l2-2-1', title: 'Conducting Interviews', duration: '40m' }, { id: 'l2-2-2', title: 'Creating Personas', duration: '28m' }] },
    ],
  },
  {
    id: 'c3',
    title: 'Digital Marketing Mastery',
    description: 'Grow your business with cutting-edge digital marketing strategies.',
    longDescription: 'This course is your ultimate guide to digital marketing. Learn about SEO, content marketing, social media marketing, email marketing, and paid advertising. We will explore various platforms and tools to help you create effective marketing campaigns.',
    price: 99.99,
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'marketing analytics',
    modules: [
      { id: 'm3-1', title: 'SEO Essentials', lessons: [{ id: 'l3-1-1', title: 'Keyword Research', duration: '45m' }, { id: 'l3-1-2', title: 'On-Page SEO', duration: '40m' }] },
      { id: 'm3-2', title: 'Social Media Strategy', lessons: [{ id: 'l3-2-1', title: 'Platform Deep Dive', duration: '50m' }, { id: 'l3-2-2', title: 'Content Creation', duration: '45m' }] },
    ],
  },
];

export const MOCK_USER: User = {
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  courses: [
    { courseId: 'c1', purchaseDate: '2023-10-15', status: 'approved' },
    { courseId: 'c2', purchaseDate: '2023-11-01', status: 'pending' },
  ],
};

export const MOCK_PURCHASE_REQUESTS: PurchaseRequest[] = [
    {
        id: 'req1',
        userId: 'u1',
        userName: 'John Smith',
        userEmail: 'john.smith@example.com',
        courseId: 'c3',
        courseName: 'Digital Marketing Mastery',
        requestDate: '2023-11-05',
    },
    {
        id: 'req2',
        userId: 'u2',
        userName: 'Jane Doe',
        userEmail: 'jane.doe@example.com',
        courseId: 'c1',
        courseName: 'Modern Web Development',
        requestDate: '2023-11-06',
    },
     {
        id: 'req3',
        userId: 'u1',
        userName: 'Alex Doe',
        userEmail: 'alex.doe@example.com',
        courseId: 'c2',
        courseName: 'UI/UX Design Fundamentals',
        requestDate: '2023-11-01',
    }
];
