import { type BreadcrumbItem } from '@/types';
import { Head, useForm, usePage } from '@inertiajs/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AppLayout from '@/Layouts/app-layout';
import SettingsLayout from '@/Layouts/settings/layout';
import WithdrawalHistory from '@/Components/WithdrawalHistory';
import ReferredApplicationsList from '@/Components/ReferredApplicationsList';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'User Profile',
        href: '/profile',
    },
];

export default function Show({ 
    user, 
    referredApplications, 
    totalReferredApplications, 
    approvedReferredApplications, 
    withdrawals, 
    filters 
}) {
    const { auth } = usePage().props;
    const { data, setData, post, processing, errors, reset } = useForm({
        amount: '',
        method: '',
        mobile_number: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('commission.profile.withdraw'), {
            onSuccess: () => reset(),
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="User Profile" />

            <SettingsLayout>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-5">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 bg-red-50 rounded-lg p-3">
                                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div className="ml-5">
                                <h3 className="text-sm font-medium text-gray-500">Current Balance</h3>
                                <p className="text-2xl font-semibold text-gray-900">৳{user.commission_balance ? parseFloat(user.commission_balance).toFixed(2) : '0.00'}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-5">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 bg-red-50 rounded-lg p-3">
                                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z" />
                                </svg>
                            </div>
                            <div className="ml-5">
                                <h3 className="text-sm font-medium text-gray-500">Total Earned</h3>
                                <p className="text-2xl font-semibold text-gray-900">৳{user.total_commission_earned ? parseFloat(user.total_commission_earned.toString()).toFixed(2) : '0.00'}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-5">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 bg-red-50 rounded-lg p-3">
                                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </div>
                            <div className="ml-5">
                                <h3 className="text-sm font-medium text-gray-500">Total Referrals</h3>
                                <p className="text-2xl font-semibold text-gray-900">{totalReferredApplications}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-5">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 bg-red-50 rounded-lg p-3">
                                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div className="ml-5">
                                <h3 className="text-sm font-medium text-gray-500">Approved Referrals</h3>
                                <p className="text-2xl font-semibold text-gray-900">{approvedReferredApplications}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <Tabs defaultValue="withdrawal-request" className="space-y-6">
                    <TabsList className="bg-white border border-gray-200 rounded-lg p-1">
                        <TabsTrigger 
                            value="withdrawal-request"
                            className="data-[state=active]:bg-red-600 data-[state=active]:text-white px-4 py-2 text-sm font-medium rounded-md transition-colors"
                        >
                            Withdrawal Request
                        </TabsTrigger>
                        <TabsTrigger 
                            value="referred-applications"
                            className="data-[state=active]:bg-red-600 data-[state=active]:text-white px-4 py-2 text-sm font-medium rounded-md transition-colors"
                        >
                            Referred Applications
                        </TabsTrigger>
                        <TabsTrigger 
                            value="withdrawal-history"
                            className="data-[state=active]:bg-red-600 data-[state=active]:text-white px-4 py-2 text-sm font-medium rounded-md transition-colors"
                        >
                            Withdrawal History
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="withdrawal-request">
                        <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
                            <div className="p-6 border-b border-gray-200">
                                <h3 className="text-lg font-semibold text-gray-900">Request Withdrawal</h3>
                            </div>
                            <form onSubmit={submit} className="p-6 space-y-6">
                                <div>
                                    <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">Amount (৳)</label>
                                    <input
                                        id="amount"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={data.amount}
                                        onChange={(e) => setData('amount', e.target.value)}
                                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
                                        placeholder="0.00"
                                    />
                                    {errors.amount && <p className="mt-2 text-sm text-red-600">{errors.amount}</p>}
                                </div>

                                <div>
                                    <label htmlFor="method" className="block text-sm font-medium text-gray-700 mb-1">Withdrawal Method</label>
                                    <select
                                        id="method"
                                        value={data.method}
                                        onChange={(e) => setData('method', e.target.value)}
                                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
                                    >
                                        <option value="">Select Method</option>
                                        <option value="bkash">Bkash</option>
                                        <option value="nagad">Nagad</option>
                                        <option value="rocket">Rocket</option>
                                        <option value="office_cash">Office Cash</option>
                                    </select>
                                    {errors.method && <p className="mt-2 text-sm text-red-600">{errors.method}</p>}
                                </div>

                                {data.method !== 'office_cash' && data.method !== '' && (
                                    <div>
                                        <label htmlFor="mobile_number" className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
                                        <input
                                            id="mobile_number"
                                            type="text"
                                            value={data.mobile_number}
                                            onChange={(e) => setData('mobile_number', e.target.value)}
                                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
                                            placeholder="01XXXXXXXXX"
                                        />
                                        {errors.mobile_number && <p className="mt-2 text-sm text-red-600">{errors.mobile_number}</p>}
                                    </div>
                                )}

                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                    >
                                        {processing ? 'Processing...' : 'Request Withdrawal'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </TabsContent>

                    <TabsContent value="referred-applications">
                        <ReferredApplicationsList referredApplications={referredApplications} filters={filters} />
                    </TabsContent>

                    <TabsContent value="withdrawal-history">
                        <WithdrawalHistory withdrawals={withdrawals} />
                    </TabsContent>
                </Tabs>
            </SettingsLayout>
        </AppLayout>
    );
}