// resources/js/Components/dashboard/Settings/MyExam/Countdown.tsx
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface CountdownProps {
    initialTime: number;
    onComplete: () => void;
    className?: string;
}

export function Countdown({ initialTime, onComplete, className }: CountdownProps) {
    const [time, setTime] = useState(initialTime);
    const radius = 60;
    const circumference = 2 * Math.PI * radius;

    useEffect(() => {
        if (time <= 0) {
            onComplete();
            return;
        }

        const timer = setInterval(() => {
            setTime(prevTime => prevTime - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [time, onComplete]);

    const formatTime = (seconds: number) => {
        const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
        const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
        const s = (seconds % 60).toString().padStart(2, '0');
        return `${h}:${m}:${s}`;
    };

    const progress = (time / initialTime) * 100;
    const offset = circumference - (progress / 100) * circumference;

    const getColor = () => {
        if (progress > 50) return 'stroke-green-500';
        if (progress > 20) return 'stroke-yellow-500';
        return 'stroke-red-500';
    };

    return (
        <div className={cn("relative flex items-center justify-center", className)} style={{ width: radius * 2 + 20, height: radius * 2 + 20 }}>
            <svg className="absolute" width={radius * 2 + 20} height={radius * 2 + 20}>
                <circle
                    className="text-gray-300"
                    strokeWidth="10"
                    stroke="currentColor"
                    fill="transparent"
                    r={radius}
                    cx={radius + 10}
                    cy={radius + 10}
                />
                <circle
                    className={cn("transition-all duration-1000 ease-linear", getColor())}
                    strokeWidth="10"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    stroke="currentColor"
                    fill="transparent"
                    r={radius}
                    cx={radius + 10}
                    cy={radius + 10}
                    style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }}
                />
            </svg>
            <div className="absolute text-2xl font-bold">
                {formatTime(time)}
            </div>
        </div>
    );
}
