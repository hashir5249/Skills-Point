
"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import type { Course, User, PurchaseRequest, Banner } from '@/lib/types';
import { COURSES as MOCK_COURSES, MOCK_USERS, MOCK_PURCHASE_REQUESTS, MOCK_BANNERS } from '@/lib/mock-data';

// Custom hook for persisting state to localStorage
function useStickyState<T>(defaultValue: T, key: string): [T, React.Dispatch<React.SetStateAction<T>>] {
    const [value, setValue] = useState<T>(() => {
        if (typeof window === 'undefined') {
            return defaultValue;
        }
        const stickyValue = window.localStorage.getItem(key);
        return stickyValue !== null
            ? JSON.parse(stickyValue)
            : defaultValue;
    });

    useEffect(() => {
        window.localStorage.setItem(key, JSON.stringify(value));
    }, [key, value]);

    return [value, setValue];
}


type AppContextType = {
    courses: Course[];
    setCourses: React.Dispatch<React.SetStateAction<Course[]>>;
    users: User[];
    setUsers: React.Dispatch<React.SetStateAction<User[]>>;
    requests: PurchaseRequest[];
    setRequests: React.Dispatch<React.SetStateAction<PurchaseRequest[]>>;
    banners: Banner[];
    setBanners: React.Dispatch<React.SetStateAction<Banner[]>>;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
    const [courses, setCourses] = useStickyState<Course[]>(MOCK_COURSES, 'courses');
    const [users, setUsers] = useStickyState<User[]>(MOCK_USERS, 'users');
    const [requests, setRequests] = useStickyState<PurchaseRequest[]>(MOCK_PURCHASE_REQUESTS, 'requests');
    const [banners, setBanners] = useStickyState<Banner[]>(MOCK_BANNERS, 'banners');

    return (
        <AppContext.Provider value={{ courses, setCourses, users, setUsers, requests, setRequests, banners, setBanners }}>
            {children}
        </AppContext.Provider>
    );
}

export function useAppContext() {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
}
    
