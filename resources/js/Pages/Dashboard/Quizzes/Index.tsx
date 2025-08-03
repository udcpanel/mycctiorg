// resources/js/Pages/Dashboard/Quizzes/Index.tsx
import { Link, Head, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { PageProps, Quiz } from '@/types';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface QuizzesPageProps extends PageProps {
    quizzes: Quiz[];
}

export default function Index({ auth, quizzes }: QuizzesPageProps) {
    const { delete: destroy, processing } = useForm();
    const { props: { success, error } } = usePage();
    const [searchTerm, setSearchTerm] = useState('');

    const deleteQuiz = (id: number) => {
        if (confirm('Are you sure you want to delete this quiz?')) {
            destroy(route('dashboard.quizzes.destroy', id), {
                preserveScroll: true,
            });
        }
    };

    const filteredQuizzes = quizzes.filter(quiz =>
        quiz.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (quiz.course && quiz.course.title.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Course Wise Exam Subject Assign</h2>}
        >
            <Head title="Course Wise Exam Subject Assign" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center mb-4">
                        <Input
                            type="text"
                            placeholder="Search quizzes..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="max-w-sm"
                        />
                        <div className="flex space-x-4">
                            <Button asChild variant="outline">
                                <Link href={route('dashboard.questions.index')}>Question Bank</Link>
                            </Button>
                            <Button asChild>
                                <Link href={route('dashboard.quizzes.create')}>Create Exam</Link>
                            </Button>
                        </div>
                    </div>
                    {(success || error) && (
                        <div className={`bg-${success ? 'green' : 'red'}-100 border border-${success ? 'green' : 'red'}-400 text-${success ? 'green' : 'red'}-700 px-4 py-3 rounded relative mb-4`} role="alert">
                            <span className="block sm:inline">{success || error}</span>
                        </div>
                    )}
                    <Card>
                        <CardHeader>
                            <CardTitle>Course Wise Exam Assign</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {filteredQuizzes.length > 0 ? (
                                    filteredQuizzes.map((quiz) => (
                                        <div key={quiz.id} className="flex items-center justify-between p-4 border rounded-lg">
                                            <div>
                                                <h3 className="font-semibold">{quiz.title}</h3>
                                                <p className="text-sm text-muted-foreground">{quiz.course ? quiz.course.title : 'Course Not Found'}</p>
                                            </div>
                                            <div className="flex items-center space-x-4">
                                                <Badge variant={quiz.is_published ? 'success' : 'secondary'}>
                                                    {quiz.is_published ? 'Published' : 'Draft'}
                                                </Badge>
                                                <Button asChild variant="outline" size="sm">
                                                    <Link href={route('dashboard.quizzes.edit', quiz.id)}>Edit</Link>
                                                </Button>
                                                <Button
                                                    variant="destructive"
                                                    size="sm"
                                                    onClick={() => deleteQuiz(quiz.id)}
                                                    disabled={processing}
                                                >
                                                    Delete
                                                </Button>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-center text-muted-foreground">No quizzes found.</p>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}