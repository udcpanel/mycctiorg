import { useState, useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Question, Quiz, Option } from '@/types';
import { PlusCircle, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

interface EditQuestionModalProps {
    question: Question;
    quizzes: Quiz[];
    children?: React.ReactNode;
}

export default function EditQuestionModal({ question, quizzes, children }: EditQuestionModalProps) {
    const [open, setOpen] = useState(false);
    const { data, setData, patch, processing, errors, reset } = useForm({
        quiz_id: String(question.quiz_id),
        question_text: question.question_text,
        question_type: question.question_type,
        points: question.points,
        options: question.options.map(opt => ({ ...opt, id: opt.id || null })), // Ensure options have IDs
    });

    useEffect(() => {
        if (open) {
            setData({
                quiz_id: String(question.quiz_id),
                question_text: question.question_text,
                options: question.options.map(opt => ({ ...opt, id: opt.id || null })),
            });
        }
    }, [open, question]);

    const handleOptionChange = (index: number, field: keyof Option, value: string | boolean) => {
        const newOptions = [...data.options];
        // @ts-ignore
        newOptions[index][field] = value;
        setData('options', newOptions);
    };

    const addOption = () => {
        setData('options', [...data.options, { id: null, option_text: '', is_correct: false }]);
    };

    const removeOption = (index: number) => {
        const newOptions = data.options.filter((_, i) => i !== index);
        setData('options', newOptions);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        patch(route('dashboard.questions.update', question.id), {
            onSuccess: () => {
                toast.success('Question updated successfully!');
                setOpen(false);
                reset();
            },
            onError: (err) => {
                console.error('Error updating question:', err);
                toast.error('Failed to update question. Please check the form for errors.');
            },
        });
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                {children || <Button variant="outline" size="sm">Edit</Button>}
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Edit Question</DialogTitle>
                    <DialogDescription>
                        Make changes to your question here. Click save when you're done.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={submit} className="grid gap-4 py-4">
                    <div className="grid gap-2">
                        <Label htmlFor="quiz_id">Quiz</Label>
                        <Select
                            onValueChange={(value) => setData('quiz_id', value)}
                            value={data.quiz_id}
                            disabled={processing}
                        >
                            <SelectTrigger id="quiz_id">
                                <SelectValue placeholder="Select a quiz" />
                            </SelectTrigger>
                            <SelectContent>
                                {quizzes.map((quiz) => (
                                    <SelectItem key={quiz.id} value={String(quiz.id)}>
                                        {quiz.title}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {errors.quiz_id && <p className="text-red-500 text-xs mt-1">{errors.quiz_id}</p>}
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="question_text">Question Text</Label>
                        <Textarea
                            id="question_text"
                            value={data.question_text}
                            onChange={(e) => setData('question_text', e.target.value)}
                            required
                            disabled={processing}
                        />
                        {errors.question_text && <p className="text-red-500 text-xs mt-1">{errors.question_text}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="question_type">Question Type</Label>
                            <Select
                                onValueChange={(value) => setData('question_type', value)}
                                value={data.question_type}
                                disabled={processing}
                            >
                                <SelectTrigger id="question_type">
                                    <SelectValue placeholder="Select a type" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="multiple_choice">Multiple Choice</SelectItem>
                                    <SelectItem value="true_false">True/False</SelectItem>
                                    <SelectItem value="essay">Essay</SelectItem>
                                </SelectContent>
                            </Select>
                            {errors.question_type && <p className="text-red-500 text-xs mt-1">{errors.question_type}</p>}
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="points">Points</Label>
                            <Input
                                id="points"
                                type="number"
                                value={data.points}
                                onChange={(e) => setData('points', parseInt(e.target.value))}
                                required
                                disabled={processing}
                            />
                            {errors.points && <p className="text-red-500 text-xs mt-1">{errors.points}</p>}
                        </div>
                    </div>

                    <div className="grid gap-2">
                        <Label>Options</Label>
                        {data.options.map((option, index) => (
                            <div key={option.id || `new-${index}`} className="flex items-center space-x-2">
                                <Input
                                    value={option.option_text}
                                    onChange={(e) => handleOptionChange(index, 'option_text', e.target.value)}
                                    placeholder={`Option ${index + 1}`}
                                    required
                                    disabled={processing}
                                />
                                <div className="flex items-center space-x-1">
                                    <Checkbox
                                        checked={option.is_correct}
                                        onCheckedChange={(checked) => handleOptionChange(index, 'is_correct', checked as boolean)}
                                        disabled={processing}
                                    />
                                    <Label>Correct</Label>
                                </div>
                                <Button
                                    type="button"
                                    variant="destructive"
                                    size="icon"
                                    onClick={() => removeOption(index)}
                                    disabled={processing}
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        ))}
                        <Button type="button" variant="outline" onClick={addOption} disabled={processing}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Option
                        </Button>
                        {errors.options && <p className="text-red-500 text-xs mt-1">{errors.options}</p>}
                    </div>

                    <DialogFooter>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Saving...' : 'Save changes'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}