import { useState } from 'react';
import { router, usePage } from '@inertiajs/react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
} from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { PlusCircle } from 'lucide-react';

export function CreateUserModal() {
    const [open, setOpen] = useState(false);
    const [data, setData] = useState({
        name: '',
        email: '',
        student_id: '',
        mobile_number: '',
        role: 'student', // Default role
        password: '',
        password_confirmation: '',
    });
    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setData({ ...data, [e.target.id]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        router.post(route('dashboard.users.store'), data, {
            onSuccess: () => {
                setOpen(false);
                setData({
                    name: '',
                    email: '',
                    student_id: '',
                    mobile_number: '',
                    role: 'student',
                    password: '',
                    password_confirmation: '',
                });
                setErrors({});
                router.reload({ only: ['users'] });
            },
            onError: (errors) => {
                setErrors(errors);
            },
            preserveScroll: true,
        });
    };

    return (
        <Dialog open={open} onOpenChange={(isOpen) => {
            setOpen(isOpen);
            if (!isOpen) {
                setErrors({});
            }
        }}>
            <DialogTrigger asChild>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" /> Create New User
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Create New User</DialogTitle>
                    <DialogDescription>
                        Fill in the details to create a new user account.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="name" className="text-right">
                                Name
                            </Label>
                            <Input
                                id="name"
                                value={data.name}
                                onChange={handleChange}
                                className="col-span-3"
                                required
                            />
                             {errors.name && <p className="col-span-4 text-red-500 text-xs text-right">{errors.name}</p>}
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="email" className="text-right">
                                Email
                            </Label>
                            <Input
                                id="email"
                                type="email"
                                value={data.email}
                                onChange={handleChange}
                                className="col-span-3"
                                required
                            />
                             {errors.email && <p className="col-span-4 text-red-500 text-xs text-right">{errors.email}</p>}
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="student_id" className="text-right">
                                Student ID
                            </Label>
                            <Input
                                id="student_id"
                                value={data.student_id}
                                onChange={handleChange}
                                className="col-span-3"
                            />
                            {errors.student_id && <p className="col-span-4 text-red-500 text-xs text-right">{errors.student_id}</p>}
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="mobile_number" className="text-right">
                                Mobile Number
                            </Label>
                            <Input
                                id="mobile_number"
                                value={data.mobile_number}
                                onChange={handleChange}
                                className="col-span-3"
                            />
                             {errors.mobile_number && <p className="col-span-4 text-red-500 text-xs text-right">{errors.mobile_number}</p>}
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="role" className="text-right">
                                Role
                            </Label>
                            <Select onValueChange={(value) => setData({ ...data, role: value })} value={data.role}>
                                <SelectTrigger className="col-span-3">
                                    <SelectValue placeholder="Select a role" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="admin">Admin</SelectItem>
                                    <SelectItem value="student">Student</SelectItem>
                                    <SelectItem value="teacher">Teacher</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="password" className="text-right">
                                Password
                            </Label>
                            <Input
                                id="password"
                                type="password"
                                value={data.password}
                                onChange={handleChange}
                                className="col-span-3"
                                required
                            />
                             {errors.password && <p className="col-span-4 text-red-500 text-xs text-right">{errors.password}</p>}
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="password_confirmation" className="text-right">
                                Confirm Password
                            </Label>
                            <Input
                                id="password_confirmation"
                                type="password"
                                value={data.password_confirmation}
                                onChange={handleChange}
                                className="col-span-3"
                                required
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="submit">Create User</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}