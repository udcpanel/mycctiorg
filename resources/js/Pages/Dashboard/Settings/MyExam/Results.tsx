// resources/js/Pages/Dashboard/Settings/MyExam/Results.tsx
import { Head } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import SettingsLayout from '@/Layouts/settings/layout';
import { QuizAttempt, Quiz, ApplicationData } from '@/types';

interface Props {
    attempt: QuizAttempt;
    quiz: Quiz;
    application: ApplicationData;
}

export default function Results({ attempt, quiz, application }: Props) {
    const isPassed = attempt.score >= (quiz.passing_score || 70);
    const correctAnswers = (attempt.answers || []).filter(answer => {
        const question = quiz.questions.find(q => q.id === answer.question_id);
        if (!question) return false;
        
        return question.options.some(
            opt => opt.is_correct && opt.option_text === answer.answer
        );
    }).length;

    return (
        <SettingsLayout>
            <Head title={`Results: ${quiz.title}`} />
            
            <div className="space-y-6">
                <div className="text-center">
                    <h2 className="text-2xl font-bold">Exam Results</h2>
                    <h2 className="text-2xl font-bold">Chittagong Computer Technology Institute</h2>
                    <p className="mt-2 text-lg text-muted-foreground">{quiz.title}</p>
                    
                    <div className="mt-6">
                        <Badge 
                            variant={isPassed ? 'success' : 'destructive'} 
                            className="text-lg py-2 px-4"
                        >
                            {isPassed ? 'Passed' : 'Failed'} - {attempt.score}%
                        </Badge>
                        
                        <p className="mt-4 text-muted-foreground">
                            You answered {correctAnswers} out of {quiz.questions.length} questions correctly.
                        </p>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Student Information</CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Student Name</p>
                            <p className="text-lg font-semibold">{application.name}</p>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Student ID</p>
                            <p className="text-lg font-semibold">{application.student_id}</p>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Course Title</p>
                            <p className="text-lg font-semibold">{application.course?.title || 'N/A'}</p>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Batch Number</p>
                            <p className="text-lg font-semibold">{application.batch?.batch_number || 'N/A'}</p>
                        </div>
                    </CardContent>
                </Card>
                
                <Card>
                    <CardHeader>
                        <CardTitle>Question Review</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-8">
                        {quiz.questions.map((question, index) => {
                            const userAnswer = (attempt.answers || []).find(a => a.question_id === question.id);
                            const isCorrect = question.options.some(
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
                                                {question.options.map((option, i) => {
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
                
                <div className="flex justify-center">
                    <Button asChild>
                        <a href={route('settings.my-exam.index')}>Back to My Exams</a>
                    </Button>
                </div>
            </div>
        </SettingsLayout>
    );
}