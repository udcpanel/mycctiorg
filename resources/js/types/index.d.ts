import { LucideIcon } from 'lucide-react';
import type { Config } from 'ziggy-js';

export interface Auth {
    user: User;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export interface NavItem {
    title: string;
    href: string;
    icon?: LucideIcon | null;
    isActive?: boolean;
}

export interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    ziggy: Config & { location: string };
    sidebarOpen: boolean;
    [key: string]: unknown;
}

export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    commission_balance: number;
    student_id?: string | null;
    mobile_number?: string | null;
    role: string;
    application_id?: number | null;
    total_commission_earned?: number | null;
    [key: string]: unknown; // This allows for additional properties...
}

export interface Withdrawal {
    id: number;
    withdrawal_id: string;
    user_id: number;
    amount: number;
    method: string;
    mobile_number: string;
    status: 'pending' | 'approved' | 'rejected';
    request_date: string;
    approved_date: string | null;
    created_at: string;
    updated_at: string;
    user?: User; // Optional: if you load the user relationship
}

export interface Option {
    id: number;
    question_id: number;
    option_text: string;
    is_correct: boolean;
    created_at: string;
    updated_at: string;
}

export interface Question {
    id: number;
    quiz_id: number;
    question_text: string;
    question_type: string;
    points: number;
    created_at: string;
    updated_at: string;
    options?: Option[];
}

export interface Quiz {
    id: number;
    title: string;
    description: string;
    course_id: string;
    time_limit: number;
    passing_score: number;
    is_published: boolean;
    created_at: string;
    updated_at: string;
    questions_count?: number;
    course?: CourseList;
    questions: Question[];
}

export interface QuizAttempt {
    id: number;
    user_id: number;
    quiz_id: number;
    started_at: string;
    completed_at: string | null;
    score: number | null;
    answers: { question_id: number; answer: string; }[];
    user?: User;
    quiz?: Quiz;
}
