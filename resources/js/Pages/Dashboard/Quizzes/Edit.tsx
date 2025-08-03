// resources/js/Pages/Dashboard/Quizzes/Edit.tsx
import { useForm, Head, usePage } from '@inertiajs/react';
import { PageProps, CourseList, Quiz } from '@/types';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';

interface EditQuizPageProps extends PageProps {
    quiz: Quiz;
    courses: CourseList[];
}

export default function Edit({ auth, quiz, courses }: EditQuizPageProps) {
    const { data, setData, put, errors } = useForm({
        title: quiz.title || '',
        description: quiz.description || '',
        course_id: String(quiz.course_id) || '',
        time_limit: quiz.time_limit || 60,
        passing_score: quiz.passing_score || 70,
        is_published: quiz.is_published || false,
    });
    const { flash } = usePage().props as { flash: { message?: string } };

    console.log('Flash message in Edit.tsx:', flash);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('dashboard.quizzes.update', quiz.id), {
            preserveScroll: true,
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Edit Quiz</h2>}
        >
            <Head title="Edit Quiz" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Edit Quiz</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {flash.message && (
                                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-4" role="alert">
                                    <span className="block sm:inline">{flash.message}</span>
                                </div>
                            )}
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <Label htmlFor="title">Title</Label>
                                    <Input
                                        id="title"
                                        value={data.title}
                                        onChange={(e) => setData('title', e.target.value)}
                                    />
                                    {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
                                </div>
                                <div>
                                    <Label htmlFor="description">Description</Label>
                                    <Textarea
                                        id="description"
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                    />
                                    {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
                                </div>
                                <div>
                                    <Label htmlFor="course_id">Course</Label>
                                    <Select onValueChange={(value) => setData('course_id', value)} value={data.course_id}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select a course" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {courses.map((course) => (
                                                <SelectItem key={course.id} value={course.course_id}>
                                                    {course.title}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.course_id && <p className="text-red-500 text-xs mt-1">{errors.course_id}</p>}
                                </div>
                                <div>
                                    <Label htmlFor="time_limit">Time Limit (minutes)</Label>
                                    <Input
                                        id="time_limit"
                                        type="number"
                                        value={data.time_limit}
                                        onChange={(e) => setData('time_limit', Number(e.target.value))}
                                    />
                                    {errors.time_limit && <p className="text-red-500 text-xs mt-1">{errors.time_limit}</p>}
                                </div>
                                <div>
                                    <Label htmlFor="passing_score">Passing Score (%)</Label>
                                    <Input
                                        id="passing_score"
                                        type="number"
                                        value={data.passing_score}
                                        onChange={(e) => setData('passing_score', Number(e.target.value))}
                                    />
                                    {errors.passing_score && <p className="text-red-500 text-xs mt-1">{errors.passing_score}</p>}
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Checkbox
                                        id="is_published"
                                        checked={data.is_published}
                                        onCheckedChange={(checked) => setData('is_published', Boolean(checked))}
                                    />
                                    <Label htmlFor="is_published">Published</Label>
                                </div>
                                <Button type="submit">Update Quiz</Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
