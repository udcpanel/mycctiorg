import { Head, useForm } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { FormEventHandler, useEffect, useState, useCallback } from 'react';
import axios from 'axios';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import AuthLayout from '@/Layouts/auth-layout';

    type RegisterForm = {
        name: string;
        password: string;
        password_confirmation: string;
        role: 'teacher' | 'student';
        student_id?: string;
        captcha_question: string;
        captcha_answer: string;
    };

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm<RegisterForm>({
        name: '',
        password: '',
        password_confirmation: '',
        role: 'student',
        student_id: '',
        captcha_question: '',
        captcha_answer: '',
    });

    const [captcha, setCaptcha] = useState({ question: '', answer: '' });

    const generateCaptcha = useCallback(() => {
        const num1 = Math.floor(Math.random() * 10) + 1;
        const num2 = Math.floor(Math.random() * 10) + 1;
        const operator = Math.random() > 0.5 ? '+' : '-';
        let question = '';
        let answer = 0;

        if (operator === '+') {
            question = `${num1} + ${num2} = ?`;
            answer = num1 + num2;
        } else {
            if (num1 < num2) {
                question = `${num2} - ${num1} = ?`;
                answer = num2 - num1;
            } else {
                question = `${num1} - ${num2} = ?`;
                answer = num1 - num2;
            }
        }
        setCaptcha({ question, answer: String(answer) });
        setData('captcha_question', question);
        setData('captcha_answer', '');
    }, [setData]);

    useEffect(() => {
        generateCaptcha();
    }, [generateCaptcha]);

    useEffect(() => {
        if (data.role === 'student' && data.student_id) {
            axios.get(route('get.student.name', { student_id: data.student_id }))
                .then(response => {
                    setData('name', response.data.name);
                    if (errors.student_id) {
                        reset('student_id'); // Clear student_id error if it was previously set
                    }
                })
                .catch(error => {
                    setData('name', '');
                    if (error.response && error.response.data && error.response.data.message) {
                        if (error.response.data.message === 'Invalid student ID') {
                            setData('errors', { ...errors, student_id: 'Student ID is invalid.' });
                        } else if (error.response.data.message === 'Student ID already registered') {
                            setData('errors', { ...errors, student_id: 'Already registered with this student ID.' });
                        } else {
                            setData('errors', { ...errors, student_id: 'An unexpected error occurred.' });
                        }
                    } else {
                        setData('errors', { ...errors, student_id: 'Could not verify student ID.' });
                    }
                });
        } else if (data.role === 'student') {
            setData('name', ''); // Clear name if student_id is not valid
            if (errors.student_id) {
                reset('student_id'); // Clear student_id error if it was previously set
            }
        }
    }, [data.student_id, data.role, setData, errors, reset]);


    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation', 'captcha_answer'),
        });
    };

    const isStudent = data.role === 'student';

    return (
        <AuthLayout title="Create an account" description="Enter your details below to create your account">
            <Head title="Register" />
            <form className="flex flex-col gap-6" onSubmit={submit}>
                <div className="grid gap-6">
                    <div className="grid gap-2">
                        <Label htmlFor="role">Role</Label>
                        <Select
                            onValueChange={(value: RegisterForm['role']) => setData('role', value)}
                            defaultValue={data.role}
                        >
                            <SelectTrigger id="role" tabIndex={1}>
                                <SelectValue placeholder="Select your role" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="student">Student</SelectItem>
                            </SelectContent>
                        </Select>
                        <InputError message={errors.role} />
                    </div>

                    {isStudent && (
                        <div className="grid gap-2">
                            <Label htmlFor="student_id">Student ID</Label>
                            <Input
                                id="student_id"
                                type="text"
                                required
                                tabIndex={2}
                                value={data.student_id}
                                onChange={(e) => setData('student_id', e.target.value)}
                                disabled={processing}
                                placeholder="e.g., BATCH001"
                            />
                            <InputError message={errors.student_id} />
                            <TextLink href={route('forgot.admission.roll')} className="ml-auto text-sm">
                                Forgot Student ID?
                            </TextLink>
                        </div>
                    )}

                    <div className="grid gap-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                            id="name"
                            type="text"
                            required={!isStudent}
                            readOnly={isStudent}
                            autoFocus={!isStudent}
                            tabIndex={isStudent ? 3 : 2}
                            autoComplete="name"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            disabled={processing}
                            placeholder="Full name"
                        />
                        <InputError message={errors.name} className="mt-2" />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="password">Password</Label>
                        <Input
                            id="password"
                            type="password"
                            required
                            tabIndex={isStudent ? 4 : 3}
                            autoComplete="new-password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            disabled={processing}
                            placeholder="Password"
                        />
                        <InputError message={errors.password} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="password_confirmation">Confirm password</Label>
                        <Input
                            id="password_confirmation"
                            type="password"
                            required
                            tabIndex={isStudent ? 5 : 4}
                            autoComplete="new-password"
                            value={data.password_confirmation}
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                            disabled={processing}
                            placeholder="Confirm password"
                        />
                        <InputError message={errors.password_confirmation} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="captcha_answer">Captcha: {captcha.question}</Label>
                        <Input
                            id="captcha_answer"
                            type="text"
                            required
                            tabIndex={isStudent ? 6 : 5}
                            value={data.captcha_answer}
                            onChange={(e) => setData('captcha_answer', e.target.value)}
                            disabled={processing}
                            placeholder="Your answer"
                        />
                        <InputError message={errors.captcha_answer} />
                    </div>

                    <Button type="submit" className="mt-2 w-full" tabIndex={isStudent ? 7 : 6} disabled={processing}>
                        {processing && <LoaderCircle className="h-4 w-4 animate-spin" />}
                        Create account
                    </Button>
                </div>

                <div className="text-center text-sm text-muted-foreground">
                    Already have an account?{' '}
                    <TextLink href={route('login')} tabIndex={isStudent ? 8 : 7}>
                        Log in
                    </TextLink>
                </div>
            </form>
        </AuthLayout>
    );
}