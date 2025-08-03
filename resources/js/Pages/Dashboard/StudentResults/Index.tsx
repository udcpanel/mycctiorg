import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router, useForm, Link } from '@inertiajs/react';
import { PageProps, QuizAttempt } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useEffect, useState } from 'react';
import StudentResultModal from './StudentResultModal';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useDebounce } from 'use-debounce';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, Filter, X, ChevronDown, ChevronUp, ArrowUpDown, Download } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

interface StudentResultsPageProps extends PageProps {
    quizAttempts: {
        data: QuizAttempt[];
        links: { url: string | null; label: string; active: boolean }[];
        current_page: number;
        last_page: number;
        from: number;
        to: number;
        total: number;
    };
    filters?: {
        search?: string;
        exam_title?: string;
        status_filter?: string;
        student_id_start?: string;
        student_id_end?: string;
        page?: number;
    };
    examTitles: { id: number; title: string }[];
}

export default function Index({ auth, quizAttempts, filters = {}, examTitles }: StudentResultsPageProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedAttempt, setSelectedAttempt] = useState<QuizAttempt | null>(null);
    const [showFilters, setShowFilters] = useState(false);
    const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'ascending' | 'descending' } | null>(null);

    const { data, setData, get } = useForm({
        search: filters.search || '',
        exam_title: filters.exam_title || '',
        status_filter: filters.status_filter || '',
        student_id_start: filters.student_id_start || '',
        student_id_end: filters.student_id_end || '',
        page: filters.page || 1,
    });

    const [debouncedData] = useDebounce(data, 500);

    useEffect(() => {
        get(route('dashboard.student-results.index'), {
            preserveState: true,
            data: debouncedData,
            onSuccess: (page) => {
                // If the current page is greater than the last page, redirect to the last page
                if (page.props.quizAttempts.current_page > page.props.quizAttempts.last_page) {
                    setData('page', page.props.quizAttempts.last_page);
                }
            }
        });
    }, [debouncedData]);

    const openResultModal = (attempt: QuizAttempt) => {
        setSelectedAttempt(attempt);
        setIsModalOpen(true);
    };

    const closeResultModal = () => {
        setIsModalOpen(false);
        setSelectedAttempt(null);
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this result?')) {
            router.delete(route('dashboard.student-results.destroy', id));
        }
    };

    const handleSort = (key: string) => {
        let direction: 'ascending' | 'descending' = 'ascending';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    const sortedAttempts = (attempts: QuizAttempt[]) => {
        if (!sortConfig) return attempts;
        
        return [...attempts].sort((a, b) => {
            // Handle nested properties safely
            const getValue = (obj: any, key: string) => {
                const keys = key.split('.');
                return keys.reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : null), obj);
            };

            const aValue = getValue(a, sortConfig.key);
            const bValue = getValue(b, sortConfig.key);

            if (aValue === null || bValue === null) return 0;
            if (aValue < bValue) {
                return sortConfig.direction === 'ascending' ? -1 : 1;
            }
            if (aValue > bValue) {
                return sortConfig.direction === 'ascending' ? 1 : -1;
            }
            return 0;
        });
    };

    // Handle both array and paginated response formats
    const completedAttempts = sortedAttempts(quizAttempts.data || []);

    const handlePageChange = (page: number) => {
        setData('page', page);
    };

    const SortIcon = ({ columnKey }: { columnKey: string }) => {
        if (!sortConfig || sortConfig.key !== columnKey) return <ArrowUpDown className="ml-1 h-3 w-3 opacity-50" />;
        return sortConfig.direction === 'ascending' 
            ? <ChevronUp className="ml-1 h-3 w-3" /> 
            : <ChevronDown className="ml-1 h-3 w-3" />;
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 dark:text-white leading-tight">Student Results Dashboard</h2>}
        >
            <Head title="Student Results" />

            <div className="py-8 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <Card className="border-0 shadow-sm rounded-xl bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
                        <CardHeader className="px-6 py-5 border-b border-gray-200 dark:border-gray-700">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                <CardTitle className="text-2xl font-bold text-gray-800 dark:text-white">
                                    Exam Results
                                </CardTitle>
                                <div className="flex items-center gap-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => {
                                            const queryString = new URLSearchParams(data).toString();
                                            const url = route('dashboard.student-results.export.pdf') + '?' + queryString;
                                            const link = document.createElement('a');
                                            link.href = url;
                                            link.setAttribute('download', 'student_results.pdf'); // Suggests a filename
                                            document.body.appendChild(link);
                                            link.click();
                                            document.body.removeChild(link);
                                        }}
                                        className="flex items-center gap-2"
                                    >
                                        Export PDF
                                        <Download className="h-4 w-4" />
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => setShowFilters(!showFilters)}
                                        className="flex items-center gap-2"
                                    >
                                        <Filter className="h-4 w-4" />
                                        Filters
                                        {showFilters ? (
                                            <ChevronUp className="h-4 w-4" />
                                        ) : (
                                            <ChevronDown className="h-4 w-4" />
                                        )}
                                    </Button>
                                </div>
                            </div>
                        </CardHeader>
                        
                        <CardContent className="p-0">
                            {/* Expanded Filters Section */}
                            {showFilters && (
                                <div className="p-6 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                        <div className="relative">
                                            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                            <Input
                                                type="text"
                                                placeholder="Search students..."
                                                value={data.search}
                                                onChange={e => setData('search', e.target.value)}
                                                className="pl-10"
                                            />
                                        </div>
                                        
                                        <Select value={data.exam_title} onValueChange={value => setData('exam_title', value)}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select exam" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="all">All Exams</SelectItem>
                                                {examTitles.map(title => (
                                                    <SelectItem key={title.id} value={title.id.toString()}>
                                                        {title.title}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        
                                        <Select value={data.status_filter} onValueChange={value => setData('status_filter', value)}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Result status" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="all">All Results</SelectItem>
                                                <SelectItem value="passed">Passed Only</SelectItem>
                                                <SelectItem value="failed">Failed Only</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        
                                        <div className="flex items-center gap-2">
                                            <Input
                                                type="text"
                                                placeholder="From ID"
                                                value={data.student_id_start}
                                                onChange={e => setData('student_id_start', e.target.value)}
                                            />
                                            <span className="text-gray-500">to</span>
                                            <Input
                                                type="text"
                                                placeholder="To ID"
                                                value={data.student_id_end}
                                                onChange={e => setData('student_id_end', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="mt-4 flex justify-end">
                                        <Button 
                                            variant="ghost" 
                                            size="sm" 
                                            onClick={() => {
                                                setData({
                                                    search: '',
                                                    exam_title: '',
                                                    status_filter: '',
                                                    student_id_start: '',
                                                    student_id_end: '',
                                                });
                                            }}
                                            className="flex items-center gap-1"
                                        >
                                            <X className="h-4 w-4" />
                                            Reset filters
                                        </Button>
                                    </div>
                                </div>
                            )}
                            
                            {/* Results Table */}
                            <div className="overflow-hidden">
                                <Table className="min-w-full">
                                    <TableHeader className="bg-gray-100 dark:bg-gray-800">
                                        <TableRow>
                                            <TableHead className="w-[60px]">
                                                <button 
                                                    onClick={() => handleSort('id')}
                                                    className="flex items-center font-semibold"
                                                >
                                                    # <SortIcon columnKey="id" />
                                                </button>
                                            </TableHead>
                                            <TableHead>
                                                <button 
                                                    onClick={() => handleSort('user.name')}
                                                    className="flex items-center font-semibold"
                                                >
                                                    Student <SortIcon columnKey="user.name" />
                                                </button>
                                            </TableHead>
                                            <TableHead>
                                                <button 
                                                    onClick={() => handleSort('user.student_id')}
                                                    className="flex items-center font-semibold"
                                                >
                                                    ID <SortIcon columnKey="user.student_id" />
                                                </button>
                                            </TableHead>
                                            <TableHead>
                                                <button 
                                                    onClick={() => handleSort('quiz.title')}
                                                    className="flex items-center font-semibold"
                                                >
                                                    Exam <SortIcon columnKey="quiz.title" />
                                                </button>
                                            </TableHead>
                                            <TableHead className="text-right">
                                                <button 
                                                    onClick={() => handleSort('score')}
                                                    className="flex items-center justify-end font-semibold"
                                                >
                                                    Score <SortIcon columnKey="score" />
                                                </button>
                                            </TableHead>
                                            <TableHead>
                                                <button 
                                                    onClick={() => handleSort('score')} // Same as score for pass/fail
                                                    className="flex items-center font-semibold"
                                                >
                                                    Status <SortIcon columnKey="score" />
                                                </button>
                                            </TableHead>
                                            <TableHead className="text-right">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {completedAttempts.length > 0 ? (
                                            completedAttempts.map((attempt, index) => (
                                                <TableRow key={attempt.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                                    <TableCell className="font-medium">{index + 1}</TableCell>
                                                    <TableCell>
                                                        <div className="font-medium">
                                                            {attempt.user?.name || 'N/A'}
                                                        </div>
                                                    </TableCell>
                                                    <TableCell>
                                                        <span className="text-muted-foreground font-mono">
                                                            {attempt.user?.student_id || 'N/A'}
                                                        </span>
                                                    </TableCell>
                                                    <TableCell>
                                                        <Tooltip>
                                                            <TooltipTrigger>
                                                                <span className="line-clamp-1 max-w-[180px]">
                                                                    {attempt.quiz?.title || 'N/A'}
                                                                </span>
                                                            </TooltipTrigger>
                                                            <TooltipContent>
                                                                {attempt.quiz?.title}
                                                            </TooltipContent>
                                                        </Tooltip>
                                                    </TableCell>
                                                    <TableCell className="text-right">
                                                        <span className={`font-bold ${
                                                            attempt.score >= (attempt.quiz?.passing_score || 0) 
                                                                ? 'text-green-600 dark:text-green-400' 
                                                                : 'text-red-600 dark:text-red-400'
                                                        }`}>
                                                            {attempt.score}%
                                                        </span>
                                                    </TableCell>
                                                    <TableCell>
                                                        <Badge 
                                                            variant={attempt.score >= (attempt.quiz?.passing_score || 0) ? 'success' : 'destructive'}
                                                            className="px-2 py-1 text-xs"
                                                        >
                                                            {attempt.score >= (attempt.quiz?.passing_score || 0) ? 'Passed' : 'Failed'}
                                                        </Badge>
                                                    </TableCell>
                                                    <TableCell className="text-right">
                                                        <div className="flex justify-end gap-2">
                                                            <Button 
                                                                variant="outline" 
                                                                size="sm" 
                                                                onClick={() => openResultModal(attempt)}
                                                                className="h-8"
                                                            >
                                                                View
                                                            </Button>
                                                            <Button 
                                                                variant="outline" 
                                                                size="sm" 
                                                                onClick={() => handleDelete(attempt.id)}
                                                                className="h-8 text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700"
                                                            >
                                                                Delete
                                                            </Button>
                                                        </div>
                                                    </TableCell>
                                                </TableRow>
                                            ))
                                        ) : (
                                            <TableRow>
                                                <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                                                    No results found. Try adjusting your filters.
                                                </TableCell>
                                            </TableRow>
                                        )}
                                    </TableBody>
                                </Table>
                            </div>
                        </CardContent>

                        {/* Pagination */}
                        {quizAttempts.links && quizAttempts.last_page > 1 && (
                            <div className="flex flex-wrap justify-center gap-2 p-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
                                {quizAttempts.links.map((link, index) => (
                                    <Button
                                        key={index}
                                        variant={link.active ? "default" : "outline"}
                                        size="sm"
                                        onClick={() => {
                                            if (link.url) {
                                                const url = new URL(link.url);
                                                handlePageChange(Number(url.searchParams.get('page')));
                                            }
                                        }}
                                        disabled={!link.url}
                                        className={link.active ? "font-bold" : ""}
                                    >
                                        {link.label.replace(/&laquo;/g, '«').replace(/&raquo;/g, '»')}
                                    </Button>
                                ))}
                            </div>
                        )}
                    </Card>
                </div>
            </div>

            <StudentResultModal
                isOpen={isModalOpen}
                onClose={closeResultModal}
                attempt={selectedAttempt}
            />
        </AuthenticatedLayout>
    );
}