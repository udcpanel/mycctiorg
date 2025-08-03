import { Head, useForm } from '@inertiajs/react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Countdown } from '@/Components/dashboard/Settings/MyExam/Countdown';
import SettingsLayout from '@/Layouts/settings/layout';
import { Quiz, QuizAttempt, Question } from '@/types';
import { useEffect, useState, useCallback, useMemo } from 'react';
import WarningModal from '@/Components/dashboard/Settings/MyExam/WarningModal';

interface Props {
    quiz: Quiz;
    attempt: QuizAttempt;
    timeRemaining?: number;
}

export default function Show({ quiz, attempt, timeRemaining }: Props) {
    const { data, setData, post, processing } = useForm({
        answers: attempt.answers || [],
    });
    const [hasWarningBeenShown, setHasWarningBeenShown] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

    const shuffledQuestions = useMemo(() => {
        const questions = [...quiz.questions];
        for (let i = questions.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [questions[i], questions[j]] = [questions[j], questions[i]];
        }
        return questions;
    }, [quiz.questions]);

    const currentQuestion = shuffledQuestions[currentQuestionIndex];

    const handleSubmit = useCallback(() => {
        if (processing) return;
        post(route('settings.my-exam.submit', quiz.id));
    }, [processing, post, quiz.id]);

    useEffect(() => {
        const handleVisibilityChange = () => {
            if (document.hidden) {
                if (!hasWarningBeenShown) {
                    // First offense - show warning
                    setHasWarningBeenShown(true);
                    setIsModalOpen(true);
                } else {
                    // Second offense - auto submit immediately
                    handleSubmit();
                }
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);
        return () => {
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, [hasWarningBeenShown, handleSubmit]);

    const handleAnswerChange = (questionId: number, answer: string) => {
        setData(prev => {
            const existingIndex = prev.answers.findIndex(a => a.question_id === questionId);
            const newAnswers = [...prev.answers];

            if (existingIndex > -1) {
                newAnswers[existingIndex] = { question_id: questionId, answer };
            } else {
                newAnswers.push({ question_id: questionId, answer });
            }

            return { ...prev, answers: newAnswers };
        });
    };

    const handlePreviousQuestion = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(prevIndex => prevIndex - 1);
        }
    };

    const handleNextQuestion = () => {
        const currentQuestionAnswered = data.answers.some(a => a.question_id === currentQuestion.id);
        if (!currentQuestionAnswered) {
            alert('Please answer the current question before proceeding.');
            return;
        }

        if (currentQuestionIndex < shuffledQuestions.length - 1) {
            setCurrentQuestionIndex(prevIndex => prevIndex + 1);
        } else {
            handleSubmit();
        }
    };

    // Security measures
    useEffect(() => {
        const preventDefault = (e: Event) => e.preventDefault();
        
        // Disable right-click
        document.addEventListener('contextmenu', preventDefault);
        
        // Disable keyboard shortcuts
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.ctrlKey && (e.key === 'u' || e.key === 'U' || e.key === 'i' || e.key === 'I')) {
                e.preventDefault();
            }
        };
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('contextmenu', preventDefault);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    return (
        <SettingsLayout>
            <Head title={`Quiz: ${quiz.title}`} />

            <WarningModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Warning"
                message="You switched tabs/windows. If you do this again, your exam will be automatically submitted!"
            />

            <div className="space-y-6 prevent-copy">
                <div className="flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-bold">{quiz.title}</h2>
                        <p className="text-muted-foreground">{quiz.description}</p>
                    </div>
                    
                    {timeRemaining !== undefined && (
                        <Countdown 
                            initialTime={timeRemaining} 
                            onComplete={handleSubmit}
                        />
                    )}
                </div>
                
                <p className="text-sm text-muted-foreground text-right">
                    Question {currentQuestionIndex + 1} of {shuffledQuestions.length}
                </p>
                
                <Card>
                    <CardContent className="space-y-8 pt-6">
                        {currentQuestion && (
                            <div key={currentQuestion.id} className="space-y-4">
                                <div className="flex items-start space-x-2">
                                    <span className="font-semibold">{currentQuestionIndex + 1}.</span>
                                    <div className="flex-1">
                                        <p className="font-medium">{currentQuestion.question_text}</p>
                                        
                                        <div className="mt-3 space-y-2">
                                            {currentQuestion.options.map((option, i) => (
                                                <div key={i} className="flex items-center">
                                                    <input
                                                        type="radio"
                                                        id={`q-${currentQuestion.id}-o-${i}`}
                                                        name={`q-${currentQuestion.id}`}
                                                        value={option.option_text}
                                                        checked={data.answers.some(
                                                            a => a.question_id === currentQuestion.id && 
                                                            a.answer === option.option_text
                                                        )}
                                                        onChange={() => handleAnswerChange(
                                                            currentQuestion.id, 
                                                            option.option_text
                                                        )}
                                                        className="h-4 w-4 text-primary focus:ring-primary"
                                                    />
                                                    <label 
                                                        htmlFor={`q-${currentQuestion.id}-o-${i}`}
                                                        className="ml-3 block text-sm font-medium text-gray-700"
                                                    >
                                                        {option.option_text}
                                                    </label>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
                
                <div className="flex justify-between mt-4">
                    <Button 
                        onClick={handlePreviousQuestion}
                        disabled={currentQuestionIndex === 0}
                        size="lg"
                    >
                        Previous Question
                    </Button>
                    <Button 
                        onClick={handleNextQuestion}
                        disabled={!currentQuestion || data.answers.some(a => a.question_id === currentQuestion.id) === false}
                        size="lg"
                    >
                        {currentQuestionIndex < shuffledQuestions.length - 1 ? 'Next Question' : 'Submit Quiz'}
                    </Button>
                </div>
            </div>
        </SettingsLayout>
    );
}