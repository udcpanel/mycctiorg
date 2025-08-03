import React from 'react';
import { Application } from '@/types/models';
import { format } from 'date-fns';
import Pagination from '@/Components/Pagination';
import { useForm } from '@inertiajs/react';

interface ReferredApplicationsListProps {
    referredApplications: {
        data: Application[];
        links: any[];
    };
    filters: {
        app_status: string;
        app_search: string;
        app_start_date: string;
        app_end_date: string;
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
        case 'under_review':
            return 'bg-blue-100 text-blue-800';
        case 'waitlisted':
            return 'bg-gray-100 text-gray-800';
        default:
            return 'bg-gray-100 text-gray-800';
    }
};

export default function ReferredApplicationsList({ referredApplications, filters }: ReferredApplicationsListProps) {
    const { data, setData, get } = useForm({
        app_status: filters.app_status || '',
        app_search: filters.app_search || '',
        app_start_date: filters.app_start_date || '',
        app_end_date: filters.app_end_date || '',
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
                <h3 className="text-lg font-semibold text-gray-900">Referred Applications</h3>
            </div>

            <div className="p-6 border-b border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                        <label htmlFor="app_status" className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                        <select
                            id="app_status"
                            value={data.app_status}
                            onChange={handleFilterChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
                        >
                            <option value="">All Status</option>
                            <option value="pending">Pending</option>
                            <option value="under_review">Under Review</option>
                            <option value="waitlisted">Waitlisted</option>
                            <option value="approved">Approved</option>
                            <option value="rejected">Rejected</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="app_search" className="block text-sm font-medium text-gray-700 mb-1">Search</label>
                        <input
                            type="text"
                            id="app_search"
                            value={data.app_search}
                            onChange={handleFilterChange}
                            placeholder="Name, app number, course"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
                        />
                    </div>
                    <div>
                        <label htmlFor="app_start_date" className="block text-sm font-medium text-gray-700 mb-1">From Date</label>
                        <input
                            type="date"
                            id="app_start_date"
                            value={data.app_start_date}
                            onChange={handleFilterChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
                        />
                    </div>
                    <div>
                        <label htmlFor="app_end_date" className="block text-sm font-medium text-gray-700 mb-1">To Date</label>
                        <input
                            type="date"
                            id="app_end_date"
                            value={data.app_end_date}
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

            {referredApplications.data.length > 0 ? (
                <div className="divide-y divide-gray-200">
                    {referredApplications.data.map((app) => (
                        <div key={app.id} className="p-6 hover:bg-gray-50 transition-colors">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                <div className="flex items-start space-x-4">
                                    {app.photo_url && (
                                        <img 
                                            src={app.photo_url} 
                                            alt="Student" 
                                            className="w-12 h-12 rounded-full object-cover border-2 border-red-200"
                                        />
                                    )}
                                    <div>
                                        <h4 className="text-md font-semibold text-gray-900">
                                            {app.name} <span className="text-gray-500">(#{app.application_number})</span>
                                        </h4>
                                        <p className="text-sm text-gray-600 mt-1">{app.course_title}</p>
                                        <div className="mt-2 flex flex-wrap gap-2">
                                            <span className={`px-2.5 py-0.5 text-xs font-medium rounded-full ${getStatusClass(app.status)}`}>
                                                {app.status.replace('_', ' ')}
                                            </span>
                                            <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-gray-100 text-gray-800">
                                                Fee: ৳{app.course?.course_fee || 'N/A'}
                                            </span>
                                            <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-gray-100 text-gray-800">
                                                Commission: {app.referral_commission || '0'}%
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-lg font-bold text-gray-900">
                                        ৳{app.course?.course_fee && app.referral_commission ? (parseFloat(String(app.course.course_fee)) * parseFloat(String(app.referral_commission)) / 100).toFixed(2) : '0.00'}
                                    </p>
                                    <div className="mt-1">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                            app.commission_paid_at ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                        }`}>
                                            {app.commission_paid_at ? (
                                                <>
                                                    <svg className="-ml-0.5 mr-1.5 h-2 w-2 text-green-500" fill="currentColor" viewBox="0 0 8 8">
                                                        <circle cx={4} cy={4} r={3} />
                                                    </svg>
                                                    Paid on {format(new Date(app.commission_paid_at), 'MMM d, yyyy')}
                                                </>
                                            ) : 'Pending'}
                                        </span>
                                    </div>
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
                            d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                    </svg>
                    <h3 className="mt-2 text-sm font-medium text-gray-900">No applications found</h3>
                    <p className="mt-1 text-sm text-gray-500">Try adjusting your search or filter criteria</p>
                </div>
            )}

            {referredApplications.links.length > 3 && (
                <div className="px-6 py-4 border-t border-gray-200">
                    <Pagination links={referredApplications.links} />
                </div>
            )}
        </div>
    );
}