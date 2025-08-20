
'use client';

import { useEffect, useState } from 'react';

const Logo = () => (
    <svg 
        width="150" 
        height="150" 
        viewBox="0 0 24 24" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#8A2BE2] drop-shadow-[0_4px_8px_rgba(138,43,226,0.4)]"
    >
        <path 
            d="M15 4L9.48512 12.0001L15 20" 
            stroke="currentColor" 
            strokeWidth="2"
            strokeLinecap="round" 
            strokeLinejoin="round" 
            transform="translate(-2, 0)"
        />
        <path 
            d="M9 20L19 4"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(-2, 0)"
        />
        <path 
            d="M17 5C17 4.44772 17.4477 4 18 4H21C21.5523 4 22 4.44772 22 5V19C22 19.5523 21.5523 20 21 20H18C17.4477 20 17 19.5523 17 19V5Z" 
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="0.5"
            strokeLinejoin="round"
            transform="translate(-2, 0)"
        />
    </svg>
);


export function SplashScreen() {
    const [animationClass, setAnimationClass] = useState('opacity-0 scale-90');

    useEffect(() => {
        const timer = setTimeout(() => {
            setAnimationClass('opacity-100 scale-100');
        }, 100);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
            <div className={`transition-all duration-700 ease-in-out ${animationClass}`}>
                <Logo />
            </div>
        </div>
    );
}
