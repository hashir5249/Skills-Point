import { Course, PurchaseRequest, User } from './types';

export const COURSES: Course[] = [];

export const MOCK_USERS: User[] = [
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

    