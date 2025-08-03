// resources/js/types/question.ts
export interface Question {
    id: number;
    quiz_id: number;
    question_text: string;
    question_type: 'multiple_choice' | 'true_false' | 'short_answer';
    points: number;
    options?: Option[];
    created_at: string;
    updated_at: string;
}

export interface Option {
    id?: number;
    question_id?: number;
    option_text: string;
    is_correct: boolean;
    created_at?: string;
    updated_at?: string;
}