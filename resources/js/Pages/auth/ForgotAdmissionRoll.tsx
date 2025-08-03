import { Head, useForm } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { FormEventHandler } from 'react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/Layouts/auth-layout';

interface ForgotAdmissionRollProps {
    status?: string;
}

export default function ForgotAdmissionRoll({ status }: ForgotAdmissionRollProps) {
    const { data, setData, post, processing, errors } = useForm({
        mobile_number: '',
        date_of_birth: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('find.admission.roll'));
    };

    return (
        <AuthLayout
            title="Forgot Application Number / Student ID"
            description="Enter your mobile number and date of birth to retrieve your Application Number or Student ID."
        >
            <Head title="Forgot Admission Roll" />

            {status && <div className="mb-4 text-center text-sm font-medium text-green-600" dangerouslySetInnerHTML={{ __html: status }} />}

            <form className="flex flex-col gap-6" onSubmit={submit}>
                <div className="grid gap-6">
                    <div className="grid gap-2">
                        <Label htmlFor="mobile_number">Mobile Number</Label>
                        <Input
                            id="mobile_number"
                            type="text"
                            required
                            autoFocus
                            tabIndex={1}
                            value={data.mobile_number}
                            onChange={(e) => setData('mobile_number', e.target.value)}
                            placeholder="e.g., 01712345678"
                        />
                        <InputError message={errors.mobile_number} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="date_of_birth">Date of Birth</Label>
                        <Input
                            id="date_of_birth"
                            type="date"
                            required
                            tabIndex={2}
                            value={data.date_of_birth}
                            onChange={(e) => setData('date_of_birth', e.target.value)}
                        />
                        <InputError message={errors.date_of_birth} />
                    </div>

                    <Button type="submit" className="mt-4 w-full" tabIndex={3} disabled={processing}>
                        {processing && <LoaderCircle className="h-4 w-4 animate-spin" />}
                        Find Application Number
                    </Button>
                </div>

                <div className="text-center text-sm text-muted-foreground">
                    Don't have an account?{' '}
                    <TextLink href={route('register')} tabIndex={4}>
                        Sign up
                    </TextLink>
                </div>
            </form>
        </AuthLayout>
    );
}
