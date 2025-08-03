import React from 'react';
import { Withdrawal } from '@/types/models';
import { format } from 'date-fns';
import Pagination from '@/Components/Pagination';
import { useForm } from '@inertiajs/react';

interface WithdrawalHistoryProps {
    withdrawals: {
        data: Withdrawal[];
        links: any[];
    };
    filters: {
        withdrawal_status: string;
        withdrawal_search: string;
        withdrawal_start_date: string;
        withdrawal_end_date: string;
    };
}

const getStatusClass = (status: string) => {
    switch (status) {
        case 'approved':
            return 'bg-green-100 text-green-800';
        case 'rejected':
            return 'bg-red-100 text-red-800';
        case 'pending':
            return 'bg-yellow-100 text-yellow-800';
        default:
            return 'bg-gray-100 text-gray-800';
    }
};

const getMethodIcon = (method: string) => {
    switch (method) {
        case 'bkash':
            return (
                <svg className="w-5 h-5 text-pink-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zm0 22.5c-5.799 0-10.5-4.701-10.5-10.5S6.201 1.5 12 1.5 22.5 6.201 22.5 12 17.799 22.5 12 22.5zm5.25-13.5h-1.5v-1.5h-7.5v1.5h-1.5v7.5h1.5v1.5h7.5v-1.5h1.5v-7.5zm-9 1.5h6v4.5h-6v-4.5z"/>
                </svg>
            );
        case 'nagad':
            return (
                <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22.5c-5.799 0-10.5-4.701-10.5-10.5S6.201 1.5 12 1.5 22.5 6.201 22.5 12 17.799 22.5 12 22.5zm-3-10.5h6v1.5H9v-1.5zm0 3h6v1.5H9V15z"/>
                </svg>
            );
        case 'rocket':
            return (
                <svg className="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22.5c-5.799 0-10.5-4.701-10.5-10.5S6.201 1.5 12 1.5 22.5 6.201 22.5 12 17.799 22.5 12 22.5zm-1.5-7.5h3v1.5h-3V15zm0-3h3v1.5h-3V12z"/>
                </svg>
            );
        default:
            return (
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            );
    }
};

export default function WithdrawalHistory({ withdrawals, filters }: WithdrawalHistoryProps) {
    const { data, setData, get } = useForm({
        withdrawal_status: filters?.withdrawal_status || '',
        withdrawal_search: filters?.withdrawal_search || '',
        withdrawal_start_date: filters?.withdrawal_start_date || '',
        withdrawal_end_date: filters?.withdrawal_end_date || '',
    });

    const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setData(e.target.id as keyof typeof data, e.target.value);
    };

    const applyFilters = () => {
        get(route('commission.profile.show'), { data: data, preserveState: true, preserveScroll: true });
    };

    return (
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Withdrawal History</h3>
            </div>

            <div className="p-6 border-b border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                        <label htmlFor="withdrawal_status" className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                        <select
                            id="withdrawal_status"
                            value={data.withdrawal_status}
                            onChange={handleFilterChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
                        >
                            <option value="">All Status</option>
                            <option value="pending">Pending</option>
                            <option value="approved">Approved</option>
                            <option value="rejected">Rejected</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="withdrawal_search" className="block text-sm font-medium text-gray-700 mb-1">Search</label>
                        <input
                            type="text"
                            id="withdrawal_search"
                            value={data.withdrawal_search}
                            onChange={handleFilterChange}
                            placeholder="Method, mobile or ID"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
                        />
                    </div>
                    <div>
                        <label htmlFor="withdrawal_start_date" className="block text-sm font-medium text-gray-700 mb-1">From Date</label>
                        <input
                            type="date"
                            id="withdrawal_start_date"
                            value={data.withdrawal_start_date}
                            onChange={handleFilterChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
                        />
                    </div>
                    <div>
                        <label htmlFor="withdrawal_end_date" className="block text-sm font-medium text-gray-700 mb-1">To Date</label>
                        <input
                            type="date"
                            id="withdrawal_end_date"
                            value={data.withdrawal_end_date}
                            onChange={handleFilterChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
                        />
                    </div>
                </div>
                <div className="mt-4 flex justify-end">
                    <button
                        onClick={applyFilters}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
                    >
                        Apply Filters
                    </button>
                </div>
            </div>

            {withdrawals.data.length > 0 ? (
                <div className="divide-y divide-gray-200">
                    {withdrawals.data.map((withdrawal) => (
                        <div key={withdrawal.id} className="p-6 hover:bg-gray-50 transition-colors">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                <div className="flex items-start space-x-4">
                                    <div className="flex-shrink-0 mt-1">
                                        {getMethodIcon(withdrawal.method)}
                                    </div>
                                    <div>
                                        <h4 className="text-md font-semibold text-gray-900">
                                            {withdrawal.method.replace('_', ' ').toUpperCase()} Withdrawal
                                            <span className="text-gray-500 ml-2">(ID: {withdrawal.withdrawal_id})</span>
                                        </h4>
                                        <div className="mt-2 flex flex-wrap gap-2">
                                            <span className={`px-2.5 py-0.5 text-xs font-medium rounded-full ${getStatusClass(withdrawal.status)}`}>
                                                {withdrawal.status}
                                            </span>
                                            {withdrawal.mobile_number && (
                                                <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-gray-100 text-gray-800">
                                                    {withdrawal.mobile_number}
                                                </span>
                                            )}
                                            <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-gray-100 text-gray-800">
                                                Requested: {format(new Date(withdrawal.request_date), 'MMM d, yyyy')}
                                            </span>
                                            {withdrawal.approved_date && (
                                                <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-gray-100 text-gray-800">
                                                    Approved: {format(new Date(withdrawal.approved_date), 'MMM d, yyyy')}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-lg font-bold text-gray-900">
                                        ৳{parseFloat(withdrawal.amount).toFixed(2)}
                                    </p>
                                    <p className="text-sm text-gray-500 mt-1 capitalize">
                                        {withdrawal.method.replace('_', ' ')}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="p-6 text-center">
                    <svg
                        className="mx-auto h-12 w-12 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1}
                            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                    </svg>
                    <h3 className="mt-2 text-sm font-medium text-gray-900">No withdrawals found</h3>
                    <p className="mt-1 text-sm text-gray-500">Try adjusting your search or filter criteria</p>
                </div>
            )}

            {withdrawals.links.length > 3 && (
                <div className="px-6 py-4 border-t border-gray-200">
                    <Pagination links={withdrawals.links} />
                </div>
            )}
        </div>
    );
}