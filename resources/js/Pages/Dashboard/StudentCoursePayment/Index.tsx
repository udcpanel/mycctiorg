import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Breadcrumb } from '@/components/Breadcrumb';
import { useState } from 'react';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

interface Application {
    id: number;
    application_number: string;
    name: string;
    course_title: string;
    course_fee: number;
    payment_status: string;
    transaction_id: string | null;
    amount: number | null;
    method: string | null;
    paid_at: string | null;
    mobile: string | null;
    verified_at: string | null;
    notes: string | null;
}

interface PaymentButtonProps {
    application: Application;
    applications: PaginatedApplications; // Add applications prop
    searchTerm: string; // Add searchTerm prop
}

const PaymentButton: React.FC<PaymentButtonProps> = ({ application, applications, searchTerm }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [data, setData] = useState({
        application_id: application.id,
        application_number: application.application_number,
        transaction_id: '',
        amount: application.course_fee.toString(),
        method: '',
        mobile: '',
        notes: '',
        account_number: '', // Add account_number to state
    });

    const isMobileMethod = data.method === 'Bkash' || data.method === 'Nagad' || data.method === 'Rocket';
    const isBankTransferMethod = data.method === 'Bank Transfer'; // New variable for bank transfer

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setData(prevData => {
            let newData = { ...prevData, [name]: value };

            if (name === 'method') {
                if (value === 'Cash') {
                    newData.transaction_id = 'cash' + Math.floor(Math.random() * 10000000);
                } else {
                    newData.transaction_id = ''; // Clear if not cash
                }
                if (!['Bkash', 'Nagad', 'Rocket'].includes(value)) {
                    newData.mobile = ''; // Clear mobile if not a mobile method
                }
                if (value !== 'Bank Transfer') {
                    newData.account_number = ''; // Clear account number if not bank transfer
                }
            }
            return newData;
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Submitting payment with data:', data); // Log data before submission
        router.post(route('dashboard.payments.store'), data, {
            onSuccess: () => {
                setIsModalOpen(false);
                router.reload({ preserveState: true, preserveScroll: true, only: ['flash'] });
                router.get(route('dashboard.student-course-payment.index', { page: applications.current_page, search: searchTerm }), {
                    preserveState: true,
                    preserveScroll: true,
                    only: ['applications'],
                    onSuccess: () => {
                        // This callback will be executed after the applications data is reloaded
                        // You can add any additional logic here if needed
                    }
                });
            },
            onError: (errors) => {
                console.error('Payment submission error:', errors);
                // Log individual field errors for debugging
                if (errors) {
                    Object.entries(errors).forEach(([key, value]) => {
                        console.error(`Field: ${key}, Error: ${value}`);
                    });
                }
            }
        });
    };

    return (
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="ml-2">Payment</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Record Payment for {application.application_number}</DialogTitle>
                    <DialogDescription>
                        Enter the payment details for this application.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <label htmlFor="transaction_id" className="text-right">
                            Transaction ID
                        </label>
                        <Input
                            id="transaction_id"
                            name="transaction_id"
                            value={data.transaction_id}
                            onChange={handleChange}
                            className="col-span-3"
                            required={data.method !== 'Cash'}
                            disabled={data.method === 'Cash'}
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <label htmlFor="amount" className="text-right">
                            Amount
                        </label>
                        <Input
                            id="amount"
                            name="amount"
                            type="number"
                            value={data.amount}
                            onChange={handleChange}
                            className="col-span-3"
                            required
                            readOnly // Make the amount field read-only
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <label htmlFor="method" className="text-right">
                            Method
                        </label>
                        <select
                            id="method"
                            name="method"
                            value={data.method}
                            onChange={handleChange}
                            className="col-span-3 border border-input bg-background hover:bg-accent hover:text-accent-foreground rounded-md px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            required
                        >
                            <option value="">Select Method</option>
                            <option value="Bank Transfer">Bank Transfer</option>
                            <option value="Bkash">Bkash</option>
                            <option value="Nagad">Nagad</option>
                            <option value="Rocket">Rocket</option>
                            <option value="Cash">Cash</option>
                        </select>
                    </div>
                    {isBankTransferMethod && (
                        <div className="grid grid-cols-4 items-center gap-4">
                            <label htmlFor="account_number" className="text-right">
                                Account Number
                            </label>
                            <Input
                                id="account_number"
                                name="account_number"
                                value={data.account_number}
                                onChange={handleChange}
                                className="col-span-3"
                                required={isBankTransferMethod}
                            />
                        </div>
                    )}
                    {isMobileMethod && (
                        <div className="grid grid-cols-4 items-center gap-4">
                            <label htmlFor="mobile" className="text-right">
                                Mobile Number
                            </label>
                            <Input
                                id="mobile"
                                name="mobile"
                                type="tel"
                                value={data.mobile}
                                onChange={handleChange}
                                className="col-span-3"
                                required={isMobileMethod}
                                pattern="01[0-9]{9}"
                                title="Please enter a valid 11-digit Bangladeshi mobile number."
                            />
                        </div>
                    )}
                    <div className="grid grid-cols-4 items-center gap-4">
                        <label htmlFor="notes" className="text-right">
                            Notes
                        </label>
                        <textarea
                            id="notes"
                            name="notes"
                            value={data.notes}
                            onChange={handleChange}
                            className="col-span-3 flex h-20 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        />
                    </div>
                    <div className="flex justify-end">
                        <Button type="submit">Submit Payment</Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
};

interface PaginatedApplications {
    data: Application[];
    links: {
        url: string | null;
        label: string;
        active: boolean;
    }[];
    current_page: number;
    last_page: number;
    from: number;
    to: number;
    total: number;
    first_page_url: string | null;
    last_page_url: string | null;
    next_page_url: string | null;
    prev_page_url: string | null;
    path: string;
    per_page: number;
}

interface ViewButtonProps {
    application: Application;
    applications: PaginatedApplications; // Add applications prop
    searchTerm: string; // Add searchTerm prop
}

const ViewButton: React.FC<ViewButtonProps> = ({ application, applications, searchTerm }) => {
    const [isVerifying, setIsVerifying] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false); // State for the main view modal
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false); // State for the confirmation modal

    const handleVerifyPaymentConfirm = () => {
        setIsVerifying(true);
        router.post(route('dashboard.payments.verify'), { application_id: application.id }, {
            onSuccess: () => {
                router.get(route('dashboard.student-course-payment.index', { page: applications.current_page, search: searchTerm }), {
                    preserveState: true,
                    preserveScroll: true,
                    only: ['applications'],
                    onSuccess: () => {
                        setIsModalOpen(false); // Close main modal
                        setIsConfirmModalOpen(false); // Close confirmation modal
                    }
                });
            },
            onError: (errors) => {
                console.error('Payment verification error:', errors);
                alert('Failed to verify payment. Check console for details.');
            },
            onFinish: () => {
                setIsVerifying(false);
            }
        });
    };

    return (
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" size="sm">View</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-2xl overflow-y-auto max-h-[80vh]">
                <DialogHeader>
                    <DialogTitle>Application Details</DialogTitle>
                    <DialogDescription>
                        Full details of the application.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex flex-col space-y-1.5 p-4 border rounded-md">
                            <p className="text-sm text-muted-foreground">Application Number</p>
                            <p className="font-semibold">{application.application_number}</p>
                        </div>
                        <div className="flex flex-col space-y-1.5 p-4 border rounded-md">
                            <p className="text-sm text-muted-foreground">Student Name</p>
                            <p className="font-semibold">{application.name}</p>
                        </div>
                        <div className="flex flex-col space-y-1.5 p-4 border rounded-md">
                            <p className="text-sm text-muted-foreground">Course Title</p>
                            <p className="font-semibold">{application.course_title}</p>
                        </div>
                        <div className="flex flex-col space-y-1.5 p-4 border rounded-md">
                            <p className="text-sm text-muted-foreground">Payment Status</p>
                            <p className="font-semibold">
                                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                    application.payment_status === 'paid' ? 'bg-green-100 text-green-800' :
                                    application.payment_status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                    application.payment_status === 'unpaid' ? 'bg-red-100 text-red-800' :
                                    application.payment_status === 'failed' ? 'bg-red-100 text-red-800' :
                                    application.payment_status === 'refunded' ? 'bg-blue-100 text-blue-800' :
                                    'bg-gray-100 text-gray-800' // Default fallback
                                }`}>
                                    {application.payment_status}
                                </span>
                            </p>
                        </div>
                        <div className="flex flex-col space-y-1.5 p-4 border rounded-md">
                            <p className="text-sm text-muted-foreground">Transaction ID</p>
                            <p className="font-semibold">{application.transaction_id || 'N/A'}</p>
                        </div>
                        <div className="flex flex-col space-y-1.5 p-4 border rounded-md">
                            <p className="text-sm text-muted-foreground">Amount Paid</p>
                            <p className="font-semibold">{application.amount || 'N/A'}</p>
                        </div>
                        <div className="flex flex-col space-y-1.5 p-4 border rounded-md">
                            <p className="text-sm text-muted-foreground">Payment Method</p>
                            <p className="font-semibold">{application.method || 'N/A'}</p>
                        </div>
                        <div className="flex flex-col space-y-1.5 p-4 border rounded-md">
                            <p className="text-sm text-muted-foreground">Payment Mobile</p>
                            <p className="font-semibold">{application.mobile || 'N/A'}</p>
                        </div>
                        <div className="flex flex-col space-y-1.5 p-4 border rounded-md">
                            <p className="text-sm text-muted-foreground">Paid At</p>
                            <p className="font-semibold">{application.paid_at ? new Date(application.paid_at).toLocaleString() : 'N/A'}</p>
                        </div>
                        <div className="flex flex-col space-y-1.5 p-4 border rounded-md">
                            <p className="text-sm text-muted-foreground">Verified At</p>
                            <p className="font-semibold">{application.verified_at ? new Date(application.verified_at).toLocaleString() : 'N/A'}</p>
                        </div>
                        <div className="flex flex-col space-y-1.5 p-4 border rounded-md col-span-full">
                            <p className="text-sm text-muted-foreground">Notes</p>
                            <p className="font-semibold">{application.notes || 'N/A'}</p>
                        </div>
                    </div>
                </div>
                <div className="flex justify-end mt-4 space-x-2">
                    {application.payment_status === 'pending' && (
                        <Button onClick={() => setIsConfirmModalOpen(true)} disabled={isVerifying}>
                            {isVerifying ? 'Verifying...' : 'Verify Payment'}
                        </Button>
                    )}
                    {application.payment_status === 'paid' && (
                        <a
                            href={route('dashboard.student-course-payment.export-single-pdf', { application_id: application.id })}
                            target="_blank"
                            className="inline-flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-blue-500 focus:bg-blue-700 active:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition ease-in-out duration-150"
                        >
                            Download Recipt
                        </a>
                    )}
                </div>
            </DialogContent>

            {/* Confirmation Dialog */}
            <Dialog open={isConfirmModalOpen} onOpenChange={setIsConfirmModalOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Confirm Payment Verification</DialogTitle>
                        <DialogDescription>
                            Are you sure you want to verify this payment? This action cannot be undone.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setIsConfirmModalOpen(false)}>Cancel</Button>
                        <Button onClick={handleVerifyPaymentConfirm} disabled={isVerifying}>
                            {isVerifying ? 'Verifying...' : 'Confirm'}
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        </Dialog>
    );
};



export default function StudentCoursePayment({ auth, applications, search, status }: PageProps<{ applications: PaginatedApplications, search?: string, status?: string }>) {
    const [searchTerm, setSearchTerm] = useState(search || '');
    const [filterStatus, setFilterStatus] = useState(status || '');

    const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        let newSearchTerm = searchTerm;
        let newFilterStatus = filterStatus;

        if (name === 'search') {
            newSearchTerm = value;
            setSearchTerm(value);
        } else if (name === 'status') {
            newFilterStatus = value;
            setFilterStatus(value);
        }

        router.get(route('dashboard.student-course-payment.index'), { search: newSearchTerm, status: newFilterStatus }, { preserveState: true, replace: true });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">Student Course Payment</h2>}
        >
            <Head title="Student Course Payment" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="mb-4">
                        <Breadcrumb items={[
                            { label: 'Dashboard', href: route('dashboard') },
                            { label: 'Student Course Payment' }
                        ]} />
                    </div>
                    <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-4 flex justify-between items-center">
                            <div className="flex items-center">
                                <Input
                                    type="text"
                                    placeholder="Search payments..."
                                    value={searchTerm}
                                    onChange={handleFilterChange}
                                    name="search"
                                    className="max-w-sm"
                                />
                                <select
                                    name="status"
                                    value={filterStatus}
                                    onChange={handleFilterChange}
                                    className="ml-4 border border-input bg-background hover:bg-accent hover:text-accent-foreground rounded-md px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <option value="">All Statuses</option>
                                    <option value="paid">Paid</option>
                                    <option value="pending">Pending</option>
                                    <option value="unpaid">Unpaid</option>
                                    <option value="failed">Failed</option>
                                    <option value="refunded">Refunded</option>
                                </select>
                            </div>
                            <a
                                href={route('dashboard.student-course-payment.export.pdf', { search: searchTerm, status: filterStatus })}
                                className="inline-flex items-center px-4 py-2 bg-gray-800 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-gray-700 focus:bg-gray-700 active:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition ease-in-out duration-150"
                                target="_blank"
                            >
                                Export PDF
                            </a>
                        </div>
                        <Table>
                            <TableCaption>A list of student course payments.</TableCaption>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[50px]">SL</TableHead>
                                    <TableHead className="w-[100px]">Application No.</TableHead>
                                    <TableHead>Student Name</TableHead>
                                    <TableHead>Course Title</TableHead>
                                    <TableHead>Course Fee</TableHead>
                                    <TableHead>Payment Status</TableHead>
                                    <TableHead>Payment Date</TableHead>
                                     <TableHead className="text-right">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {applications.data.map((application, index) => (
                                    <TableRow key={application.id}>
                                        <TableCell>{applications.from + index}</TableCell>
                                        <TableCell className="font-medium">{application.application_number}</TableCell>
                                        <TableCell>{application.name}</TableCell>
                                        <TableCell>{application.course_title}</TableCell>
                                        <TableCell>{application.course_fee}</TableCell>
                                        <TableCell>
                                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                                application.payment_status === 'paid' ? 'bg-green-100 text-green-800' :
                                                application.payment_status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                application.payment_status === 'unpaid' ? 'bg-red-100 text-red-800' :
                                                application.payment_status === 'failed' ? 'bg-red-100 text-red-800' :
                                                application.payment_status === 'refunded' ? 'bg-blue-100 text-blue-800' :
                                                'bg-gray-100 text-gray-800' // Default fallback
                                            }`}>
                                                {application.payment_status}
                                            </span>
                                        </TableCell>
                                        <TableCell>
                                            {application.paid_at ? new Date(application.paid_at).toLocaleDateString('en-GB') : 'N/A'}
                                        </TableCell>
                                        <TableCell className="text-right flex justify-end items-center">
                                            <ViewButton application={application} applications={applications} searchTerm={searchTerm} />
                                            {application.payment_status !== 'paid' && application.payment_status !== 'pending' && (
                                                <PaymentButton application={application} applications={applications} searchTerm={searchTerm} />
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                        <div className="flex justify-between items-center p-4">
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                                Showing {applications.from} to {applications.to} of {applications.total} entries
                            </div>
                            <div className="flex space-x-2">
                                {applications.links.map((link, index) => (
                                    <Link
                                        key={index}
                                        href={link.url || '#'}
                                        className={`px-3 py-1 border rounded ${link.active ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200'} ${!link.url ? 'opacity-50 cursor-not-allowed' : ''}`}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}