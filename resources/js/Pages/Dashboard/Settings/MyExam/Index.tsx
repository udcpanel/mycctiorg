// resources/js/Pages/Dashboard/Settings/MyExam/Index.tsx
import { Head, Link } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import SettingsLayout from '@/Layouts/settings/layout';
import { Quiz, QuizAttempt, ApplicationData } from '@/types';

interface Props {
    application: ApplicationData;
    quizzes: Quiz[];
    attempts: QuizAttempt[];
}

export default function Index({ application, quizzes, attempts }: Props) {
    const getAttemptStatus = (quizId: number) => {
        const attempt = attempts.find(a => a.quiz_id === quizId);
        if (!attempt) return null;
        
        return attempt.completed_at 
            ? { status: 'completed', score: attempt.score }
            : { status: 'in_progress' };
    };

    return (
        <SettingsLayout>
            <Head title="My Exam" />
            
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-bold">My Exam</h2>
                        <p className="text-muted-foreground">
                            Available exam for {application.course ? application.course.title : 'your course'}
                        </p>
                    </div>
                    <Button asChild>
                        <Link href={route('dashboard')}>Back to Dashboard</Link>
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {quizzes.map(quiz => {
                        const attemptStatus = getAttemptStatus(quiz.id);
                        
                        return (
                            <Card key={quiz.id}>
                                <CardHeader>
                                    <CardTitle className="flex justify-between items-start">
                                        <span>{quiz.title}</span>
                                        {attemptStatus && (
                                            <Badge 
                                                variant={attemptStatus.status === 'completed' 
                                                    ? attemptStatus.score >= (quiz.passing_score || 70)
                                                        ? 'success' 
                                                        : 'destructive'
                                                    : 'warning'}
                                            >
                                                {attemptStatus.status === 'completed' 
                                                    ? `${attemptStatus.score}%` 
                                                    : 'In Progress'}
                                            </Badge>
                                        )}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground mb-4">{quiz.description}</p>
                                    
                                    <div className="flex justify-between items-center">
                                        <div className="text-sm text-muted-foreground">
                                            {quiz.questions_count} questions
                                            {quiz.time_limit && ` • ${quiz.time_limit} min`}
                                        </div>
                                        
                                        <Button asChild size="sm">
                                            <Link href={route('settings.my-exam.show', quiz.id)}>
                                                {attemptStatus && attemptStatus.status === 'completed' ? 'View Result' : (attemptStatus ? 'Continue' : 'Start')}
                                            </Link>
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </SettingsLayout>
    );
}