import { Head, usePage } from '@inertiajs/react';
import { Users, Clock, DollarSign, CreditCard, CalendarCheck, GraduationCap } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

import AppLayout from '@/Layouts/app-layout';
import { type BreadcrumbItem, PageProps } from '@/types';
import StudentProfile from '@/components/student-profile';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: route('dashboard'),
    },
];

interface DailyAdmittedData {
    date: string;
    count: number;
}

export default function Dashboard({
    admittedStudentsCount,
    pendingStudentsCount,
    pendingWithdrawalsCount,
    pendingPaymentsCount,
    admittedStudentsCurrentMonthCount,
    biggestBatchNumber,
    studentsInBiggestBatchCount,
    admittedStudentsDailyCount,
    studentProfile,
}: PageProps<{
    admittedStudentsCount: number;
    pendingStudentsCount: number;
    pendingWithdrawalsCount: number;
    pendingPaymentsCount: number;
    admittedStudentsCurrentMonthCount: number;
    biggestBatchNumber: string;
    studentsInBiggestBatchCount: number;
    admittedStudentsDailyCount: DailyAdmittedData[];
    isAdmin: boolean;
    isStudent: boolean;
    studentProfile: any;
}>) {

    const { props } = usePage<PageProps<{ isAdmin: boolean, isStudent: boolean }>>();
    const { isAdmin, isStudent } = props;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-col gap-6 p-4 md:gap-8 md:p-6">
                {isStudent && studentProfile && <StudentProfile studentProfile={studentProfile} />}
                {isAdmin && (
                    <>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {/* Admitted Students */}
                            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-red-50 to-white p-6 shadow-sm transition-all duration-300 hover:shadow-md dark:from-red-900/20 dark:to-gray-800">
                                <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-red-100 opacity-30 dark:bg-red-800/30"></div>
                                <div className="relative z-10 flex flex-col">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                            Admitted Students
                                        </h3>
                                        <div className="rounded-lg bg-red-100 p-2 dark:bg-red-800/30">
                                            <Users className="h-5 w-5 text-red-600 dark:text-red-400" />
                                        </div>
                                    </div>
                                    <div className="mt-4 flex items-end justify-between">
                                        <span className="text-3xl font-bold text-gray-800 dark:text-white">
                                            {admittedStudentsCount}
                                        </span>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">
                                            Total approved
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Pending Students */}
                            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-50 to-white p-6 shadow-sm transition-all duration-300 hover:shadow-md dark:from-orange-900/20 dark:to-gray-800">
                                <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-orange-100 opacity-30 dark:bg-orange-800/30"></div>
                                <div className="relative z-10 flex flex-col">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                            Pending Students
                                        </h3>
                                        <div className="rounded-lg bg-orange-100 p-2 dark:bg-orange-800/30">
                                            <Clock className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                                        </div>
                                    </div>
                                    <div className="mt-4 flex items-end justify-between">
                                        <span className="text-3xl font-bold text-gray-800 dark:text-white">
                                            {pendingStudentsCount}
                                        </span>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">
                                            Awaiting approval
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Pending Withdrawals */}
                            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-50 to-white p-6 shadow-sm transition-all duration-300 hover:shadow-md dark:from-blue-900/20 dark:to-gray-800">
                                <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-blue-100 opacity-30 dark:bg-blue-800/30"></div>
                                <div className="relative z-10 flex flex-col">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                            Pending Withdrawals
                                        </h3>
                                        <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-800/30">
                                            <DollarSign className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                        </div>
                                    </div>
                                    <div className="mt-4 flex items-end justify-between">
                                        <span className="text-3xl font-bold text-gray-800 dark:text-white">
                                            {pendingWithdrawalsCount}
                                        </span>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">
                                            Requests pending
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Pending Payments */}
                            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-green-50 to-white p-6 shadow-sm transition-all duration-300 hover:shadow-md dark:from-green-900/20 dark:to-gray-800">
                        <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-green-100 opacity-30 dark:bg-green-800/30"></div>
                        <div className="relative z-10 flex flex-col">
                            <div className="flex items-center justify-between">
                                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                    Pending Payments
                                </h3>
                                <div className="rounded-lg bg-green-100 p-2 dark:bg-green-800/30">
                                    <CreditCard className="h-5 w-5 text-green-600 dark:text-green-400" />
                                </div>
                            </div>
                            <div className="mt-4 flex items-end justify-between">
                                <span className="text-3xl font-bold text-gray-800 dark:text-white">
                                    {pendingPaymentsCount}
                                </span>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                    Awaiting processing
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Admitted This Month */}
                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-50 to-white p-6 shadow-sm transition-all duration-300 hover:shadow-md dark:from-purple-900/20 dark:to-gray-800">
                        <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-purple-100 opacity-30 dark:bg-purple-800/30"></div>
                        <div className="relative z-10 flex flex-col">
                            <div className="flex items-center justify-between">
                                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                    Admitted This Month
                                </h3>
                                <div className="rounded-lg bg-purple-100 p-2 dark:bg-purple-800/30">
                                    <CalendarCheck className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                                </div>
                            </div>
                            <div className="mt-4 flex items-end justify-between">
                                <span className="text-3xl font-bold text-gray-800 dark:text-white">
                                    {admittedStudentsCurrentMonthCount}
                                </span>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                    Current month approvals
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Current Batch */}
                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-teal-50 to-white p-6 shadow-sm transition-all duration-300 hover:shadow-md dark:from-teal-900/20 dark:to-gray-800">
                        <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-teal-100 opacity-30 dark:bg-teal-800/30"></div>
                        <div className="relative z-10 flex flex-col">
                            <div className="flex items-center justify-between">
                                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                    Current Batch ({biggestBatchNumber})
                                </h3>
                                <div className="rounded-lg bg-teal-100 p-2 dark:bg-teal-800/30">
                                    <GraduationCap className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                                </div>
                            </div>
                            <div className="mt-4 flex items-end justify-between">
                                <span className="text-3xl font-bold text-gray-800 dark:text-white">
                                    {studentsInBiggestBatchCount}
                                </span>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                    Students in batch
                                </p>
                            </div>
                        </div>
                    </div>
                        </div>

                        {/* Chart Section */}
                        <div className="flex-1 rounded-2xl bg-white p-6 shadow-sm transition-all duration-300 dark:bg-gray-800">
                            <div className="mb-6 flex items-center justify-between">
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                                        Daily Admitted Students
                                    </h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                        Current month admissions trend
                                    </p>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <div className="flex items-center">
                                        <div className="mr-2 h-3 w-3 rounded-full bg-red-500"></div>
                                        <span className="text-xs text-gray-500 dark:text-gray-400">Students</span>
                                    </div>
                                </div>
                            </div>
                            <div className="h-80">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart
                                        data={admittedStudentsDailyCount}
                                        margin={{
                                            top: 10,
                                            right: 30,
                                            left: 0,
                                            bottom: 0,
                                        }}
                                    >
                                        <defs>
                                            <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8} />
                                                <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                        <XAxis 
                                            dataKey="date" 
                                            tickLine={false}
                                            axisLine={false}
                                            tick={{ fill: '#6b7280', fontSize: 12 }}
                                        />
                                        <YAxis 
                                            tickLine={false}
                                            axisLine={false}
                                            tick={{ fill: '#6b7280', fontSize: 12 }}
                                        />
                                        <Tooltip 
                                            contentStyle={{
                                                borderRadius: '8px',
                                                border: 'none',
                                                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                                                background: '#ffffff',
                                            }}
                                        />
                                        <Area
                                            type="monotone"
                                            dataKey="count"
                			    name="Student"
                                            stroke="#ef4444"
                                            fillOpacity={1}
                                            fill="url(#colorCount)"
                                            activeDot={{ r: 6, strokeWidth: 2, fill: '#fff' }}
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </AppLayout>
    );
}
