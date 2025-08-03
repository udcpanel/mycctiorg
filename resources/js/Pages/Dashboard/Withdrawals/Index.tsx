import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Withdrawal } from '@/types/models';
import { format } from 'date-fns';
import Pagination from '@/Components/Pagination';
import { useState } from 'react';
import Modal from '@/components/dashboard/Modal';

interface WithdrawalsIndexProps extends PageProps {
    withdrawals: {
        data: Withdrawal[];
        links: any[];
    };
    filters: {
        status: string;
        search: string;
        start_date: string;
        end_date: string;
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

export default function Index({ auth, withdrawals, filters }: WithdrawalsIndexProps) {
    const { data, setData, get } = useForm({
        status: filters.status || '',
        search: filters.search || '',
        start_date: filters.start_date || '',
        end_date: filters.end_date || '',
    });
    const { flash } = usePage().props;

    const [modalState, setModalState] = useState({ show: false, withdrawal: null as Withdrawal | null });
    const [confirmModalState, setConfirmModalState] = useState({ show: false, action: '', withdrawal: null as Withdrawal | null });

    const openModal = (withdrawal: Withdrawal) => {
        setModalState({ show: true, withdrawal });
    };

    const closeModal = () => {
        setModalState({ show: false, withdrawal: null });
    };

    const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
        setData(e.target.id as any, e.target.value);
    };

    const applyFilters = () => {
        get(route('dashboard.withdrawals.index'), { data: data, preserveState: true });
    };

    const handleExportPdf = () => {
        const queryParams = new URLSearchParams(data as Record<string, string>).toString();
        window.open(route('dashboard.withdrawals.export.pdf') + '?' + queryParams, '_blank');
    };

    const { put: approvePut, processing: approving } = useForm({});
    const { put: rejectPut, processing: rejecting } = useForm({});

    const handleApprove = () => {
        setConfirmModalState({ show: true, action: 'approve', withdrawal: modalState.withdrawal });
    };

    const handleReject = () => {
        setConfirmModalState({ show: true, action: 'reject', withdrawal: modalState.withdrawal });
    };

    const handleDownloadReceipt = () => {
        if (modalState.withdrawal) {
            window.open(route('dashboard.withdrawals.export.receipt', modalState.withdrawal.id), '_blank');
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Withdrawal Requests</h2>}
            flash={flash}
        >
            <Head title="Withdrawal Requests" />

            <div className="py-8">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 border-b border-gray-200">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                                <h3 className="text-2xl font-bold text-gray-900 mb-4 md:mb-0">Withdrawal Requests</h3>
                                <button
                                    onClick={handleExportPdf}
                                    className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors flex items-center"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                                    </svg>
                                    Export to PDF
                                </button>
                            </div>
                        </div>

                        <div className="p-6 bg-gray-50 border-b border-gray-200">
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <div>
                                    <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                    <select
                                        id="status"
                                        value={data.status}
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
                                    <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">Search</label>
                                    <input
                                        id="search"
                                        type="text"
                                        value={data.search}
                                        onChange={handleFilterChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
                                        placeholder="ID, name, student ID..."
                                    />
                                </div>
                                <div>
                                    <label htmlFor="start_date" className="block text-sm font-medium text-gray-700 mb-1">From Date</label>
                                    <input
                                        id="start_date"
                                        type="date"
                                        value={data.start_date}
                                        onChange={handleFilterChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="end_date" className="block text-sm font-medium text-gray-700 mb-1">To Date</label>
                                    <input
                                        id="end_date"
                                        type="date"
                                        value={data.end_date}
                                        onChange={handleFilterChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
                                    />
                                </div>
                            </div>
                            <div className="mt-4 flex justify-end">
                                <button
                                    onClick={applyFilters}
                                    className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
                                >
                                    Apply Filters
                                </button>
                            </div>
                        </div>

                        {withdrawals.data.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Withdrawal ID</th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student ID</th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Requested At</th>
                                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {withdrawals.data.map((withdrawal) => (
                                            <tr key={withdrawal.id} className="hover:bg-gray-50 transition-colors">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{withdrawal.withdrawal_id || 'N/A'}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{withdrawal.user?.name || 'N/A'}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{withdrawal.user?.student_id || 'N/A'}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${parseFloat(withdrawal.amount).toFixed(2)}</td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(withdrawal.status)}`}>
                                                        {withdrawal.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {format(new Date(withdrawal.request_date), 'MMM d, yyyy')}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                    <button
                                                        onClick={() => openModal(withdrawal)}
                                                        className="text-red-600 hover:text-red-900 mr-4"
                                                    >
                                                        View
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                                <div className="px-6 py-4 border-t border-gray-200">
                                    <Pagination links={withdrawals.links} />
                                </div>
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
                    </div>
                </div>
            </div>

            {/* View Modal */}
<Modal show={modalState.show} onClose={closeModal}>
    {modalState.withdrawal && (
        <div className="bg-white rounded-lg overflow-hidden shadow-xl transform transition-all w-full">
            <div className="bg-white px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-gray-900">Withdrawal Details</h3>
                    <button
                        type="button"
                        className="text-gray-400 hover:text-gray-500 focus:outline-none"
                        onClick={closeModal}
                    >
                        <span className="sr-only">Close</span>
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            </div>
            <div className="px-6 py-4 w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                    <div className="w-full">
                        <p className="text-sm font-medium text-gray-500">Withdrawal ID</p>
                        <p className="mt-1 text-sm text-gray-900">{modalState.withdrawal.withdrawal_id || 'N/A'}</p>
                    </div>
                    <div className="w-full">
                        <p className="text-sm font-medium text-gray-500">User</p>
                        <p className="mt-1 text-sm text-gray-900">{modalState.withdrawal.user?.name || 'N/A'}</p>
                    </div>
                    <div className="w-full">
                        <p className="text-sm font-medium text-gray-500">Student ID</p>
                        <p className="mt-1 text-sm text-gray-900">{modalState.withdrawal.user?.student_id || 'N/A'}</p>
                    </div>
                    <div className="w-full">
                        <p className="text-sm font-medium text-gray-500">Amount</p>
                        <p className="mt-1 text-sm font-semibold text-green-600">${parseFloat(modalState.withdrawal.amount).toFixed(2)}</p>
                    </div>
                    <div className="w-full">
                        <p className="text-sm font-medium text-gray-500">Method</p>
                        <p className="mt-1 text-sm text-gray-900 capitalize">{modalState.withdrawal.method || 'N/A'}</p>
                    </div>
                    <div className="w-full">
                        <p className="text-sm font-medium text-gray-500">Mobile Number</p>
                        <p className="mt-1 text-sm text-gray-900">{modalState.withdrawal.mobile_number || 'N/A'}</p>
                    </div>
                    <div className="w-full">
                        <p className="text-sm font-medium text-gray-500">Status</p>
                        <p className="mt-1">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(modalState.withdrawal.status)}`}>
                                {modalState.withdrawal.status}
                            </span>
                        </p>
                    </div>
                    <div className="w-full">
                        <p className="text-sm font-medium text-gray-500">Requested At</p>
                        <p className="mt-1 text-sm text-gray-900">
                            {format(new Date(modalState.withdrawal.request_date), 'MMM d, yyyy h:mm a')}
                        </p>
                    </div>
                    {modalState.withdrawal.approved_by_user && (
                        <div className="w-full">
                            <p className="text-sm font-medium text-gray-500">Approved By</p>
                            <p className="mt-1 text-sm text-gray-900">{modalState.withdrawal.approved_by_user.name}</p>
                        </div>
                    )}
                    {modalState.withdrawal.approved_date && (
                        <div className="w-full">
                            <p className="text-sm font-medium text-gray-500">Approved At</p>
                            <p className="mt-1 text-sm text-gray-900">
                                {format(new Date(modalState.withdrawal.approved_date), 'MMM d, yyyy h:mm a')}
                            </p>
                        </div>
                    )}
                </div>
            </div>
            <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex justify-between w-full">
                <button
                    type="button"
                    className="inline-flex justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                    onClick={closeModal}
                >
                    Close
                </button>
                <div className="space-x-3">
                    {modalState.withdrawal.status === 'pending' && (
                        <>
                            <button
                                type="button"
                                className="inline-flex justify-center px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-md shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                                onClick={handleReject}
                                disabled={rejecting}
                            >
                                Reject
                            </button>
                            <button
                                type="button"
                                className="inline-flex justify-center px-4 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                                onClick={handleApprove}
                                disabled={approving}
                            >
                                Approve
                            </button>
                        </>
                    )}
                    {modalState.withdrawal.status === 'approved' && (
                        <button
                            type="button"
                            className="inline-flex justify-center px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-md shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                            onClick={handleDownloadReceipt}
                        >
                            Download Receipt
                        </button>
                    )}
                </div>
            </div>
        </div>
    )}
</Modal>
            {/* Confirmation Modal */}
            <Modal show={confirmModalState.show} onClose={() => setConfirmModalState({ show: false, action: '', withdrawal: null })}>
                <div className="bg-white rounded-lg overflow-hidden shadow-xl transform transition-all sm:max-w-lg sm:w-full">
                    <div className="bg-white px-6 py-4">
                        <div className="sm:flex sm:items-start">
                            <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                                <h3 className="text-lg font-medium text-gray-900">
                                    Confirm {confirmModalState.action === 'approve' ? 'Approval' : 'Rejection'}
                                </h3>
                                <div className="mt-2">
                                    <p className="text-sm text-gray-500">
                                        Are you sure you want to {confirmModalState.action} this withdrawal request?
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex justify-between">
                        <button
                            type="button"
                            className="inline-flex justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                            onClick={() => setConfirmModalState({ show: false, action: '', withdrawal: null })}
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            className="inline-flex justify-center px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-md shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                            onClick={() => {
                                if (confirmModalState.action === 'approve') {
                                    approvePut(route('dashboard.withdrawals.approve', confirmModalState.withdrawal?.id), {
                                        preserveState: true,
                                        onSuccess: () => {
                                            closeModal();
                                            setConfirmModalState({ show: false, action: '', withdrawal: null });
                                        },
                                    });
                                } else {
                                    rejectPut(route('dashboard.withdrawals.reject', confirmModalState.withdrawal?.id), {
                                        preserveState: true,
                                        onSuccess: () => {
                                            closeModal();
                                            setConfirmModalState({ show: false, action: '', withdrawal: null });
                                        },
                                    });
                                }
                            }}
                        >
                            Confirm
                        </button>
                    </div>
                </div>
            </Modal>
        </AuthenticatedLayout>
    );
}