import React from 'react';
import Modal from '@/Components/dashboard/Modal';
import { QuizAttempt, Quiz } from '@/types';
import { format } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface StudentResultModalProps {
    isOpen: boolean;
    onClose: () => void;
    attempt: QuizAttempt | null;
}

export default function StudentResultModal({ isOpen, onClose, attempt }: StudentResultModalProps) {
    console.log('Modal received attempt:', attempt);

    if (!isOpen || !attempt || !attempt.quiz) {
        console.log('Modal not open or attempt/quiz is missing.');
        return null; // Or a loading state/error message
    }

    const quiz = attempt.quiz;
    console.log('Quiz object in modal:', quiz);
    console.log('Quiz questions in modal:', quiz.questions);

    const isPassed = attempt.score !== null && quiz.passing_score !== null && attempt.score >= quiz.passing_score;
    const correctAnswers = (attempt.answers || []).filter(answer => {
        const question = quiz.questions?.find(q => q.id === answer.question_id);
        if (!question) {
            console.log('Question not found for answer:', answer);
            return false;
        }
        
        console.log('Question options:', question.options);
        return question.options?.some(
            opt => opt.is_correct && opt.option_text === answer.answer
        );
    }).length;

    return (
        <Modal show={isOpen} onClose={onClose} maxWidth="5xl">
            <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-xl">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Exam Result: {quiz.title}</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                        &times;
                    </button>
                </div>

                <div className="text-center mb-6">
                    <Badge 
                        variant={isPassed ? 'success' : 'destructive'} 
                        className="text-lg py-2 px-4"
                    >
                        {isPassed ? 'Passed' : 'Failed'} - {attempt.score !== null ? `${attempt.score}%` : 'N/A'}
                    </Badge>
                    
                    <p className="mt-4 text-muted-foreground">
                        You answered {correctAnswers} out of {quiz.questions?.length || 0} questions correctly.
                    </p>
                </div>

                <Card className="mb-6">
                    <CardHeader>
                        <CardTitle>Student Information</CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Student Name</p>
                            <p className="text-lg font-semibold">{attempt.user?.name || 'N/A'}</p>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Student ID</p>
                            <p className="text-lg font-semibold">{attempt.user?.student_id || 'N/A'}</p>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Course Title</p>
                            <p className="text-lg font-semibold">{quiz.course?.title || 'N/A'}</p>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Attempt Date</p>
                            <p className="text-lg font-semibold">{attempt.completed_at ? format(new Date(attempt.completed_at), 'MMM d, yyyy h:mm a') : 'N/A'}</p>
                        </div>
                    </CardContent>
                </Card>
                
                <Card>
                    <CardHeader>
                        <CardTitle>Question Review</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-8">
                        {quiz.questions?.map((question, index) => {
                            const userAnswer = (attempt.answers || []).find(a => a.question_id === question.id);
                            const isCorrect = question.options?.some(
                                opt => opt.is_correct && opt.option_text === userAnswer?.answer
                            );
                            
                            return (
                                <div 
                                    key={question.id} 
                                    className={`p-4 rounded-md border ${
                                        isCorrect ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
                                    }`}
                                >
                                    <div className="flex items-start space-x-2">
                                        <span className="font-semibold">{index + 1}.</span>
                                        <div className="flex-1">
                                            <p className="font-medium">{question.question_text}</p>
                                            
                                            <div className="mt-3 space-y-3">
                                                {question.options?.map((option, i) => {
                                                    const isUserAnswer = userAnswer?.answer === option.option_text;
                                                    const isActuallyCorrect = option.is_correct;
                                                    
                                                    return (
                                                        <div 
                                                            key={i} 
                                                            className={`p-2 rounded ${
                                                                isActuallyCorrect 
                                                                    ? 'bg-green-100 border border-green-300'
                                                                    : isUserAnswer 
                                                                        ? 'bg-red-100 border border-red-300'
                                                                        : ''
                                                            }`}
                                                        >
                                                            <div className="flex items-center">
                                                                <input
                                                                    type="radio"
                                                                    checked={isUserAnswer}
                                                                    readOnly
                                                                    className="h-4 w-4 text-primary"
                                                                />
                                                                <span className="ml-3">{option.option_text.trim()}</span>
                                                                
                                                                {isActuallyCorrect && (
                                                                    <span className="ml-auto text-sm text-green-700">
                                                                        Correct Answer
                                                                    </span>
                                                                )}
                                                                {isUserAnswer && !isActuallyCorrect && (
                                                                    <span className="ml-auto text-sm text-red-700">
                                                                        Your Answer
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </CardContent>
                </Card>

                <div className="flex justify-end mt-6">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600"
                    >
                        Close
                    </button>
                </div>
            </div>
        </Modal>
    );
}