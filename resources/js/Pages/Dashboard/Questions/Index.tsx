import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState, useMemo, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PageProps, Question, Quiz } from '@/types';
import { Button } from '@/components/ui/button';
import CreateQuestionModal from './Partials/CreateQuestionModal';
import EditQuestionModal from './Partials/EditQuestionModal';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface QuestionsPageProps extends PageProps {
    questions: Paginator<Question>;
    quizzes: Quiz[];
    filters: {
        search: string;
        quiz_id: string;
        per_page: string;
    };
}

export default function Index({ auth, questions, quizzes, filters }: QuestionsPageProps) {
    const [searchTerm, setSearchTerm] = useState(filters.search || '');
    const [selectedQuizId, setSelectedQuizId] = useState(filters.quiz_id || 'all');
    const [perPage, setPerPage] = useState(filters.per_page || '10');
    const [isDeleting, setIsDeleting] = useState<number | null>(null);

    const handleDelete = async (id: number) => {
        if (confirm('Are you sure you want to delete this question?')) {
            setIsDeleting(id);
            try {
                await router.delete(route('dashboard.questions.destroy', id));
                router.reload({ only: ['questions'] });
            } catch (error) {
                console.error('Error deleting question:', error);
            } finally {
                setIsDeleting(null);
            }
        }
    };

    const handleSearch = () => {
        router.get(route('dashboard.questions.index'), {
            search: searchTerm,
            quiz_id: selectedQuizId === 'all' ? '' : selectedQuizId,
            per_page: perPage,
        }, { preserveState: true, replace: true });
    };

    useEffect(() => {
        const handler = setTimeout(() => {
            handleSearch();
        }, 500); // 500ms debounce delay

        return () => {
            clearTimeout(handler);
        };
    }, [searchTerm]);

    const handleQuizFilter = (value: string) => {
        setSelectedQuizId(value);
        router.get(route('dashboard.questions.index'), {
            search: searchTerm,
            quiz_id: value === 'all' ? '' : value,
            per_page: perPage,
        }, { preserveState: true, replace: true });
    };

    const handlePerPageChange = (value: string) => {
        setPerPage(value);
        router.get(route('dashboard.questions.index'), {
            search: searchTerm,
            quiz_id: selectedQuizId === 'all' ? '' : selectedQuizId,
            per_page: value,
        }, { preserveState: true, replace: true });
    };

    const getQuizTitle = (quizId: number) => {
        const quiz = quizzes.find(q => q.id === quizId);
        return quiz ? quiz.title : 'Unknown Quiz';
    };

    const filteredQuestionsCount = useMemo(() => {
        return questions.total ?? 0;
    }, [questions.total]);

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Question Bank</h2>}
        >
            <Head title="Question Bank" />

            <div className="py-8">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">
                    {/* Header with actions */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight">Question Bank</h1>
                            <p className="text-muted-foreground">
                                Manage all your questions in one place
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
                            <Button asChild variant="outline" className="w-full sm:w-auto">
                                <Link href={route('dashboard.quizzes.index')}>Exam List</Link>
                            </Button>
                            <CreateQuestionModal quizzes={quizzes} />
                        </div>
                    </div>

                    {/* Filters */}
                    <Card className="bg-background">
                        <CardContent className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label htmlFor="search" className="text-sm font-medium leading-none">
                                        Search Questions
                                    </label>
                                    <Input
                                        id="search"
                                        type="text"
                                        placeholder="Search by question text..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="quiz-filter" className="text-sm font-medium leading-none">
                                        Filter by Quiz
                                    </label>
                                    <Select 
                                        onValueChange={handleQuizFilter} 
                                        value={selectedQuizId}
                                    >
                                        <SelectTrigger id="quiz-filter">
                                            <SelectValue placeholder="All Quizzes" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">All Quizzes</SelectItem>
                                            {quizzes.map((quiz) => (
                                                <SelectItem key={quiz.id} value={String(quiz.id)}>
                                                    {quiz.title}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="per-page" className="text-sm font-medium leading-none">
                                        Questions per page
                                    </label>
                                    <Select 
                                        onValueChange={handlePerPageChange} 
                                        value={perPage}
                                    >
                                        <SelectTrigger id="per-page">
                                            <SelectValue placeholder="10" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="10">10</SelectItem>
                                            <SelectItem value="25">25</SelectItem>
                                            <SelectItem value="50">50</SelectItem>
                                            <SelectItem value="100">100</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Questions List */}
                    <Card>
                        <CardHeader>
                            <div className="flex justify-between items-center">
                                <CardTitle>Questions</CardTitle>
                                <Badge variant="outline">
                                    {filteredQuestionsCount} {filteredQuestionsCount === 1 ? 'question' : 'questions'}
                                </Badge>
                            </div>
                        </CardHeader>
                        <Separator />
                        <CardContent className="p-6">
                            {questions.data?.length > 0 ? (
                                <div className="space-y-4">
                                    {questions.data.map((question, index) => (
                                        <div key={question.id} className="border rounded-lg overflow-hidden">
                                            <div className="flex items-center justify-between p-4 bg-muted/50">
                                                <div className="flex items-center space-x-4">
                                                    <span className="font-medium text-muted-foreground">
                                                        {(questions.from + index) - (questions.per_page * (questions.current_page - 1))}.
                                                    </span>
                                                    <h3 className="font-semibold">
                                                        {question.question_text}
                                                    </h3>
                                                </div>
                                                <div className="flex items-center space-x-3">
                                                    <Badge variant="secondary">
                                                        {getQuizTitle(question.quiz_id)}
                                                    </Badge>
                                                    <EditQuestionModal question={question} quizzes={quizzes} />
                                                    <Button 
                                                        variant="destructive" 
                                                        size="sm"
                                                        onClick={() => handleDelete(question.id)}
                                                        disabled={isDeleting === question.id}
                                                    >
                                                        {isDeleting === question.id ? 'Deleting...' : 'Delete'}
                                                    </Button>
                                                </div>
                                            </div>
                                            <Accordion type="single" collapsible>
                                                <AccordionItem value={`question-${question.id}`} className="border-0">
                                                    <AccordionTrigger className="px-4 py-2 hover:no-underline">
                                                        <span className="text-sm text-muted-foreground">
                                                            View Options
                                                        </span>
                                                    </AccordionTrigger>
                                                    <AccordionContent className="px-4 pb-4">
                                                        {question.options && question.options.length > 0 ? (
                                                            <div className="space-y-3">
                                                                <div className="space-y-2">
                                                                    <h4 className="font-medium text-sm">Correct Answer(s):</h4>
                                                                    <div className="grid grid-cols-1 gap-2">
                                                                        {question.options
                                                                            .filter(option => option.is_correct)
                                                                            .map((option) => (
                                                                                <div 
                                                                                    key={option.id} 
                                                                                    className="p-3 rounded-md bg-green-50 border border-green-200"
                                                                                >
                                                                                    <div className="flex items-center justify-between">
                                                                                        <span className="font-medium text-green-700">
                                                                                            {option.option_text}
                                                                                        </span>
                                                                                        <Badge variant="success">Correct</Badge>
                                                                                    </div>
                                                                                </div>
                                                                            ))}
                                                                    </div>
                                                                </div>
                                                                <div className="space-y-2">
                                                                    <h4 className="font-medium text-sm">Incorrect Answers:</h4>
                                                                    <div className="grid grid-cols-1 gap-2">
                                                                        {question.options
                                                                            .filter(option => !option.is_correct)
                                                                            .map((option) => (
                                                                                <div 
                                                                                    key={option.id} 
                                                                                    className="p-3 rounded-md bg-background border"
                                                                                >
                                                                                    <span className="text-muted-foreground">
                                                                                        {option.option_text}
                                                                                    </span>
                                                                                </div>
                                                                            ))}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        ) : (
                                                            <Alert variant="destructive">
                                                                <AlertDescription>
                                                                    No options available for this question.
                                                                </AlertDescription>
                                                            </Alert>
                                                        )}
                                                    </AccordionContent>
                                                </AccordionItem>
                                            </Accordion>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center py-12 space-y-4">
                                    <svg
                                        className="h-12 w-12 text-muted-foreground"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={1.5}
                                            d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                        />
                                    </svg>
                                    <h3 className="text-lg font-medium">No questions found</h3>
                                    <p className="text-sm text-muted-foreground text-center max-w-md">
                                        {filters.search || filters.quiz_id !== '' 
                                            ? 'Try adjusting your search or filter criteria'
                                            : 'Create your first question by clicking the "Add Question" button'}
                                    </p>
                                    {!(filters.search || filters.quiz_id !== '') && (
                                        <CreateQuestionModal quizzes={quizzes} variant="button" />
                                    )}
                                </div>
                            )}
                        </CardContent>
                        
                        {/* Pagination */}
                        {questions.last_page > 1 && (
                            <div className="flex items-center justify-between px-6 py-4 border-t">
                                <div className="flex-1 flex justify-between sm:hidden">
                                    <Link
                                        href={questions.links[0].url ?? '#'}
                                        className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                                        preserveState
                                    >
                                        Previous
                                    </Link>
                                    <Link
                                        href={questions.links[questions.links.length - 1].url ?? '#'}
                                        className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                                        preserveState
                                    >
                                        Next
                                    </Link>
                                </div>
                                <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                                    <div>
                                        <p className="text-sm text-gray-700">
                                            Showing <span className="font-medium">{questions.from}</span> to <span className="font-medium">{questions.to}</span> of{' '}
                                            <span className="font-medium">{questions.total}</span> results
                                        </p>
                                    </div>
                                    <div>
                                        <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                                            {questions.links.map((link, index) => (
                                                <Link
                                                    key={index}
                                                    href={link.url ?? '#'}
                                                    className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                                                        link.active
                                                            ? 'z-10 bg-indigo-50 border-indigo-500 text-indigo-600'
                                                            : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                                                    }`}
                                                    preserveState
                                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                                />
                                            ))}
                                        </nav>
                                    </div>
                                </div>
                            </div>
                        )}
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}