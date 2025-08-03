import React, { useState } from 'react';
import { useForm } from '@inertiajs/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { PlusCircle, MinusCircle } from 'lucide-react';

interface CreateQuestionModalProps {
    quizzes: Quiz[];
}

export default function CreateQuestionModal({ quizzes }: CreateQuestionModalProps) {
    const { data, setData, post, processing, errors, reset } = useForm({
        quiz_id: '',
        question_text: '',
        question_type: 'multiple_choice',
        points: 1,
        options: [] as Option[],
    });

    const [isOpen, setIsOpen] = useState(false);

    const handleAddOption = () => {
        setData('options', [...data.options, { id: Date.now(), option_text: '', is_correct: false }]);
    };

    const handleRemoveOption = (id: number) => {
        setData('options', data.options.filter(option => option.id !== id));
    };

    const handleOptionChange = (id: number, field: keyof Option, value: string | boolean) => {
        setData('options', data.options.map(option =>
            option.id === id ? { ...option, [field]: value } : option
        ) as Option[]);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('dashboard.questions.store'), {
            onSuccess: () => {
                setIsOpen(false);
                reset();
                setData('options', []); // Reset options after successful submission
            },
        });
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button>Create New Question</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle>Create New Question</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="grid gap-4 py-4">
                    <div>
                        <Label htmlFor="quiz_id">Quiz</Label>
                        <Select onValueChange={(value) => setData('quiz_id', value)} value={data.quiz_id}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a Quiz" />
                            </SelectTrigger>
                            <SelectContent>
                                {quizzes.map((quiz) => (
                                    <SelectItem key={quiz.id} value={String(quiz.id)}>{quiz.title}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {errors.quiz_id && <p className="text-red-500 text-xs mt-1">{errors.quiz_id}</p>}
                    </div>
                    <div>
                        <Label htmlFor="question_text">Question Text</Label>
                        <Textarea
                            id="question_text"
                            value={data.question_text}
                            onChange={(e) => setData('question_text', e.target.value)}
                        />
                        {errors.question_text && <p className="text-red-500 text-xs mt-1">{errors.question_text}</p>}
                    </div>
                    <div>
                        <Label htmlFor="question_type">Question Type</Label>
                        <Select onValueChange={(value) => {
                            setData('question_type', value);
                            if (value === 'true_false') {
                                setData('options', [
                                    { id: 1, option_text: 'True', is_correct: false },
                                    { id: 2, option_text: 'False', is_correct: false },
                                ]);
                            } else if (value === 'essay') {
                                setData('options', []);
                            }
                        }} value={data.question_type}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select Type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="multiple_choice">Multiple Choice</SelectItem>
                                <SelectItem value="true_false">True/False</SelectItem>
                                <SelectItem value="essay">Essay</SelectItem>
                            </SelectContent>
                        </Select>
                        {errors.question_type && <p className="text-red-500 text-xs mt-1">{errors.question_type}</p>}
                    </div>
                    {data.question_type !== 'essay' && (
                        <div>
                            <Label>Options</Label>
                            <div className="space-y-2 mt-2">
                                {data.options.map((option, index) => (
                                    <div key={option.id} className="flex items-center gap-2">
                                        <Input
                                            value={option.option_text}
                                            onChange={(e) => handleOptionChange(option.id, 'option_text', e.target.value)}
                                            placeholder={`Option ${index + 1}`}
                                        />
                                        {data.question_type === 'multiple_choice' && (
                                            <Checkbox
                                                checked={option.is_correct}
                                                onCheckedChange={(checked) => handleOptionChange(option.id, 'is_correct', Boolean(checked))}
                                                aria-label="Correct option"
                                            />
                                        )}
                                        {data.question_type === 'true_false' && (
                                            <Checkbox
                                                checked={option.is_correct}
                                                onCheckedChange={(checked) => {
                                                    // Ensure only one is true for true/false
                                                    setData('options', data.options.map(opt =>
                                                        opt.id === option.id ? { ...opt, is_correct: Boolean(checked) } : { ...opt, is_correct: false }
                                                    ) as Option[]);
                                                }}
                                                aria-label="Correct option"
                                            />
                                        )}
                                        {data.question_type === 'multiple_choice' && (
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => handleRemoveOption(option.id)}
                                            >
                                                <MinusCircle className="h-4 w-4 text-red-500" />
                                            </Button>
                                        )}
                                    </div>
                                ))}
                                {data.question_type === 'multiple_choice' && (
                                    <Button type="button" variant="outline" onClick={handleAddOption} className="w-full">
                                        <PlusCircle className="h-4 w-4 mr-2" /> Add Option
                                    </Button>
                                )}
                            </div>
                            {errors.options && <p className="text-red-500 text-xs mt-1">{errors.options}</p>}
                        </div>
                    )}
                    <div>
                        <Label htmlFor="points">Points</Label>
                        <Input
                            id="points"
                            type="number"
                            value={data.points}
                            onChange={(e) => setData('points', Number(e.target.value))}
                        />
                        {errors.points && <p className="text-red-500 text-xs mt-1">{errors.points}</p>}
                    </div>
                    <Button type="submit" disabled={processing}>Create Question</Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}