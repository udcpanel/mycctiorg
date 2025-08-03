import React, { useState, useEffect } from 'react';
import { Head, usePage, router, useForm } from '@inertiajs/react';
import AppLayout from '@/Layouts/app-layout';
import Modal from '@/Components/dashboard/Modal';
import FlashMessage from '@/Components/flashMessage/FlashMessage';
import { route } from 'ziggy-js';

export default function Index({ applications, filters, courses, batches, users }) {
  const page = usePage();
  const flash = page.props?.flash || {};
  const [showFlash, setShowFlash] = useState(false);
  const { post, put, delete: destroy } = useForm();

  // Modal states
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [selectedApp, setSelectedApp] = useState(null);

  // Reject reason UI
  const [rejectionReason, setRejectionReason] = useState('');

  // Confirmation modal states
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null);
  const [confirmTitle, setConfirmTitle] = useState('');
  const [confirmMessage, setConfirmMessage] = useState('');
  const [confirmDisabled, setConfirmDisabled] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);

  // Filters state
  const [searchText, setSearchText] = useState(filters.search || '');
  const [statusFilter, setStatusFilter] = useState(filters.status || '');
  const [paymentStatusFilter, setPaymentStatusFilter] = useState(filters.payment_status || '');
  const [courseFilter, setCourseFilter] = useState(filters.course_id || '');
  const [batchFilter, setBatchFilter] = useState(filters.batch || '');
  const [referredByFilter, setReferredByFilter] = useState(filters.referred_by || '');
  const [perPage, setPerPage] = useState(filters.per_page || 10);

  // Show flash message
  useEffect(() => {
    if (flash.success || flash.error) {
      setShowFlash(true);
      const timeout = setTimeout(() => setShowFlash(false), 3000);
      return () => clearTimeout(timeout);
    }
  }, [flash]);

  // Update filters and reload
  const updateFilters = (newFilters) => {
    router.get(
      route('dashboard.applications.index'),
      {
        ...filters,
        ...newFilters,
      },
      { preserveState: true, preserveScroll: true }
    );
  };

  // Filter handlers
  const handleSearchChange = (e) => {
    setSearchText(e.target.value);
    updateFilters({ search: e.target.value });
  };

  const handleFilterChange = (setter, key) => (e) => {
    setter(e.target.value);
    updateFilters({ [key]: e.target.value });
  };

  const handlePerPageChange = (e) => {
    setPerPage(e.target.value);
    updateFilters({ per_page: e.target.value });
  };

  const handleResetFilters = () => {
    setSearchText('');
    setStatusFilter('');
    setPaymentStatusFilter('');
    setCourseFilter('');
    setBatchFilter('');
    setReferredByFilter('');
    setPerPage(10);
    router.get(route('dashboard.applications.index'), {}, { preserveState: false, preserveScroll: true });
  };

  // Modal handlers
  const openViewModal = (app) => {
    setSelectedApp(app);
    console.log('Selected Application:', app); // Added for debugging
    setViewModalOpen(true);
  };

  const closeViewModal = () => {
    setViewModalOpen(false);
    setSelectedApp(null);
    setRejectionReason('');
    setConfirmModalOpen(false);
    setConfirmAction(null);
  };

  // Confirmation modal
  const openConfirmModal = (action, app = null) => {
    setSelectedApp(app);
    setConfirmAction(action);
    setRejectionReason('');

    let title = '';
    let message = '';
    let disabled = false;

    if (action === 'approve') {
      title = 'Confirm Approval';
      message = `Are you sure you want to approve application #${app.application_number}?`;
    } else if (action === 'reject') {
      title = 'Confirm Rejection';
      message = `Please select a rejection reason for application #${app.application_number}.`;
      disabled = true;
    } else if (action === 'delete') {
      title = 'Confirm Deletion';
      message = `Are you sure you want to delete application #${app.application_number}?`;
    } else if (action === 'approve_selected') {
      title = 'Confirm Bulk Approval';
      message = `Are you sure you want to approve ${selectedIds.length} selected applications?`;
    } else if (action === 'reject_selected') {
      title = 'Confirm Bulk Rejection';
      message = `Please select a rejection reason for ${selectedIds.length} selected applications.`;
      disabled = true;
    } else if (action === 'delete_selected') {
      title = 'Confirm Bulk Deletion';
      message = `Are you sure you want to delete ${selectedIds.length} selected applications?`;
    }

    setConfirmTitle(title);
    setConfirmMessage(message);
    setConfirmDisabled(disabled);
    setConfirmModalOpen(true);
  };

  const closeConfirmModal = () => {
    setConfirmModalOpen(false);
    setConfirmAction(null);
    setConfirmTitle('');
    setConfirmMessage('');
    setRejectionReason('');
    setConfirmDisabled(false);
  };

  // Handle rejection reason change
  useEffect(() => {
    if (confirmAction === 'reject' || confirmAction === 'reject_selected') {
      setConfirmDisabled(!rejectionReason);
    }
  }, [rejectionReason, confirmAction]);

  // Selection handlers
  const handleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedIds(applications.data.map((app) => app.id));
    } else {
      setSelectedIds([]);
    }
  };

  // Action handler
  const handleConfirm = async () => {
    const commonOptions = {
      preserveScroll: true,
      onSuccess: () => {
        setShowFlash(true);
        closeConfirmModal();
        setSelectedIds([]);
        if (!confirmAction.includes('_selected')) {
          closeViewModal();
        }
        router.reload({ only: ['applications', 'flash'] });
      },
      onError: (errors) => {
        console.error('Action failed:', errors);
        closeConfirmModal();
      }
    };

    try {
      switch (confirmAction) {
        case 'approve':
          await router.put(
            route('dashboard.applications.approve', { application: selectedApp.id }),
            {},
            commonOptions
          );
          break;

        case 'reject':
          if (!rejectionReason) {
            alert('Please select a rejection reason');
            return;
          }
          await router.post(
            route('dashboard.applications.reject', { application: selectedApp.id }),
            { rejection_reason: rejectionReason },
            commonOptions
          );
          break;

        case 'delete':
          await router.delete(
            route('dashboard.applications.destroy', { application: selectedApp.id }),
            commonOptions
          );
          break;

        case 'approve_selected':
          if (selectedIds.length === 0) {
            alert('Please select at least one application');
            return;
          }
          await router.post(
            route('dashboard.applications.bulk_approve'),
            { ids: selectedIds },
            commonOptions
          );
          break;

        case 'reject_selected':
          if (selectedIds.length === 0) {
            alert('Please select at least one application');
            return;
          }
          if (!rejectionReason) {
            alert('Please select a rejection reason');
            return;
          }
          await router.post(
            route('dashboard.applications.bulk_reject'),
            { 
              ids: selectedIds,
              rejection_reason: rejectionReason 
            },
            commonOptions
          );
          break;

        case 'delete_selected':
          if (selectedIds.length === 0) {
            alert('Please select at least one application');
            return;
          }
          await router.post(
            route('dashboard.applications.bulk_delete'),
            { ids: selectedIds },
            commonOptions
          );
          break;

        default:
          console.error('Unknown action:', confirmAction);
      }
    } catch (error) {
      console.error('Error:', error);
      
      // Enhanced error handling
      if (error.response) {
        const message = error.response.data.message || 'Action failed';
        alert(message);
      } else {
        alert('Network error or server unavailable');
      }
      closeConfirmModal();
    }
  };

  // Helper function
  const isFinalStatus = (status) => ['approved', 'rejected'].includes(status);

  return (
    <AppLayout breadcrumbs={[
      { title: 'Applications', href: route('dashboard.applications.index') },
      { title: 'Application List' }
    ]}>
      <Head title="Applications" />

      {showFlash && (
        <div className="fixed top-4 right-4 z-50">
          <FlashMessage message={flash.success || flash.error} type={flash.success ? 'success' : 'error'} />
        </div>
      )}

      <div className="p-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              New Admission Applications
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Manage student applications
            </p>
          </div>

          {selectedIds.length > 0 && (
            <div className="relative inline-block text-left">
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                onClick={() => document.getElementById('bulk-actions-menu').classList.toggle('hidden')}
              >
                Bulk Actions ({selectedIds.length})
                <svg className="-mr-1 ml-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>

              <div
                id="bulk-actions-menu"
                className="origin-top-right absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 hidden z-10"
              >
                <div className="py-1" role="menu">
                  <button
                    onClick={() => openConfirmModal('approve_selected')}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                    role="menuitem"
                  >
                    Approve Selected
                  </button>
                  <button
                    onClick={() => openConfirmModal('reject_selected')}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                    role="menuitem"
                  >
                    Reject Selected
                  </button>
                  <button
                    onClick={() => openConfirmModal('delete_selected')}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                    role="menuitem"
                  >
                    Delete Selected
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Filters Card */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <label htmlFor="search" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Search Applications
              </label>
              <input
                type="text"
                id="search"
                placeholder="Search by name, roll, or course..."
                value={searchText}
                onChange={handleSearchChange}
                className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out"
              />
            </div>

            <div>
              <label htmlFor="status" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Status
              </label>
              <select
                id="status"
                value={statusFilter}
                onChange={handleFilterChange(setStatusFilter, 'status')}
                className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out"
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
              <label htmlFor="paymentStatus" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Payment Status
              </label>
              <select
                id="paymentStatus"
                value={paymentStatusFilter}
                onChange={handleFilterChange(setPaymentStatusFilter, 'payment_status')}
                className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out"
              >
                <option value="">All Payment Status</option>
                <option value="unpaid">Unpaid</option>
                <option value="pending">Pending</option>
                <option value="paid">Paid</option>
                <option value="failed">Failed</option>
                <option value="refunded">Refunded</option>
              </select>
            </div>

            <div>
              <label htmlFor="course" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Course
              </label>
              <select
                id="course"
                value={courseFilter}
                onChange={handleFilterChange(setCourseFilter, 'course_id')}
                className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out"
              >
                <option value="">All Courses</option>
                {courses.map((course, index) => (
                  <option key={`${course.course_id}-${course.title}-${index}`} value={course.course_id}>
                    {course.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="batch" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Batch
              </label>
              <select
                id="batch"
                value={batchFilter}
                onChange={handleFilterChange(setBatchFilter, 'batch')}
                className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out"
              >
                <option value="">All Batches</option>
                {batches.map((batch) => (
                  <option key={batch.batch_number} value={batch.batch_number}>
                    {batch.batch_number}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="referrer" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Referrer ID
              </label>
              <input
                type="text"
                id="referrer"
                placeholder="Referrer student ID"
                value={referredByFilter}
                onChange={handleFilterChange(setReferredByFilter, 'referred_by')}
                className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out"
              />
            </div>

            <div>
              <label htmlFor="perPage" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Items per page
              </label>
              <select
                id="perPage"
                value={perPage}
                onChange={handlePerPageChange}
                className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out"
              >
                {[10, 25, 50, 100].map((num) => (
                  <option key={num} value={num}>
                    Show {num}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-end space-x-3">
              <button
                onClick={handleResetFilters}
                className="px-5 py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg text-sm font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition duration-150 ease-in-out shadow-sm"
              >
                Reset Filters
              </button>
              <a
                href={route('dashboard.applications.export', ['pdf']) + '?' + new URLSearchParams(filters).toString()}
                className="px-5 py-3 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition duration-150 ease-in-out flex items-center shadow-sm"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Export
              </a>
            </div>
          </div>
        </div>

        {/* Applications Table Card */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-100 dark:bg-gray-700">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                    <input
                      type="checkbox"
                      onChange={handleSelectAll}
                      checked={selectedIds.length > 0 && selectedIds.length === applications.data.length}
                      className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 dark:border-gray-600 dark:bg-gray-800 rounded"
                    />
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">#</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Date</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Roll</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Name</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Course</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Batch</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Status</th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>

              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {applications.data.length === 0 ? (
                  <tr>
                    <td colSpan="9" className="px-6 py-4 text-center text-gray-500 dark:text-gray-400">
                      <div className="flex flex-col items-center justify-center py-8">
                        <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="mt-2 text-sm font-medium text-gray-600 dark:text-gray-400">No applications found matching your criteria</p>
                        <button
                          onClick={handleResetFilters}
                          className="mt-2 px-3 py-1 text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300"
                        >
                          Reset filters
                        </button>
                      </div>
                    </td>
                  </tr>
                ) : (
                  applications.data.map((app, idx) => (
                    <tr
                      key={app.id}
                      className={`transition-colors ${selectedIds.includes(app.id) ? 'bg-blue-50 dark:bg-blue-900/20' : 'hover:bg-gray-50 dark:hover:bg-gray-700/50'}`}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(app.id)}
                          onChange={() => handleSelect(app.id)}
                          className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 dark:border-gray-600 dark:bg-gray-800 rounded"
                        />
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                        {applications.from + idx}
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                        {new Date(app.created_at).toLocaleDateString('en-GB')}
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200">
                          {app.application_number}
                        </span>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 mr-3">
                            <img
                              className="h-10 w-10 rounded-full object-cover"
                              src={app.photo_url || '/Avatar.png'}
                              alt=''
                            />
                          </div>
                          <div>
                            <div className="font-medium">{app.name}</div>
                            <div className="text-gray-500 dark:text-gray-400 text-xs">{app.email}</div>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        <div className="font-medium">{app.course_title}</div>
                        <div className="text-xs text-gray-400 dark:text-gray-500">{app.course_id}</div>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                          Batch {app.batch}
                        </span>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <span
                          className={`px-2 py-1 rounded-full font-semibold text-xs ${
                            {
                              pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
                              under_review: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
                              waitlisted: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
                              approved: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
                              rejected: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
                            }[app.status] || 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                          }`}
                        >
                          {app.status.replace('_', ' ')}
                        </span>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                        <button
                          onClick={() => openViewModal(app)}
                          className="text-indigo-600 hover:text-indigo-900 dark:hover:text-indigo-400 transition"
                          title="View"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </button>

                        <button
                          onClick={() => openConfirmModal('delete', app)}
                          className="text-red-600 hover:text-red-900 dark:hover:text-red-400 transition"
                          title="Delete"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        <div className="mt-6 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-600 dark:text-gray-400">
          <div className="mb-4 sm:mb-0">
            Showing <span className="font-medium">{applications.from}</span> to <span className="font-medium">{applications.to}</span> of <span className="font-medium">{applications.total}</span> applications
          </div>
          <div className="flex space-x-2">
            {applications.prev_page_url && (
              <button
                onClick={() => router.visit(applications.prev_page_url)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Previous
              </button>
            )}
            {applications.next_page_url && (
              <button
                onClick={() => router.visit(applications.next_page_url)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Next
              </button>
            )}
          </div>
        </div>

        {/* View Application Modal */}
        {viewModalOpen && selectedApp && (
          <Modal show={viewModalOpen} onClose={closeViewModal} maxWidth="5xl">
            <div className="p-6 space-y-6 text-gray-800 dark:text-gray-100">
              {/* Header */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Application #{selectedApp.application_number}
                  </h2>
                  <div className="mt-2 flex items-center space-x-2">
                    <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide
                      ${selectedApp.status === 'approved' ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100' :
                        selectedApp.status === 'rejected' ? 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100' :
                          'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100'}
                    `}>
                      {selectedApp.status.replace('_', ' ')}
                    </span>
                    {selectedApp.student_id && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200">
                        Student ID: {selectedApp.student_id}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex-shrink-0">
                  <div className="w-24 h-24 rounded-full border-4 border-white dark:border-gray-800 shadow-lg ring-2 ring-offset-2 ring-indigo-500 overflow-hidden flex justify-center items-center">
                    <img
                      src={selectedApp.photo_url || '/Avatar.png'}
                      alt={selectedApp.name || 'Avatar'}
                      className="object-cover w-full h-full rounded-full"
                    />
                  </div>
                </div>
              </div>

              {/* Grid Layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Personal Info Card */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
                  <div className="flex items-center mb-4">
                    <div className="p-2 rounded-full bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-300 mr-3">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Personal Information</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Full Name</p>
                        <p className="font-medium">{selectedApp.name}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Date of Birth</p>
                        <p className="font-medium">{selectedApp.date_of_birth}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Father's Name</p>
                        <p className="font-medium">{selectedApp.father_name || '-'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Mother's Name</p>
                        <p className="font-medium">{selectedApp.mother_name || '-'}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Age</p>
                        <p className="font-medium">{selectedApp.age}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Gender</p>
                        <p className="font-medium">{selectedApp.gender}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Nationality</p>
                      <p className="font-medium">{selectedApp.nationality}</p>
                    </div>
                  </div>
                </div>

                {/* Contact Info Card */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
                  <div className="flex items-center mb-4">
                    <div className="p-2 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 mr-3">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Contact Information</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Contact Number</p>
                        <p className="font-medium">{selectedApp.contact_number}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                        <p className="font-medium">{selectedApp.email || '-'}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Present Address</p>
                      <p className="font-medium">{selectedApp.present_address}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Permanent Address</p>
                      <p className="font-medium">{selectedApp.permanent_address}</p>
                    </div>
                  </div>
                </div>

                {/* Course Info Card */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
                  <div className="flex items-center mb-4">
                    <div className="p-2 rounded-full bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 mr-3">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Course & Batch</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Course</p>
                        <p className="font-medium">{selectedApp.course_title}</p>
                        <p className="text-xs text-gray-400 dark:text-gray-500">{selectedApp.course_id}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Batch</p>
                        <p className="font-medium">{selectedApp.batch}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Course Fee</p>
                        <p className="font-medium">{selectedApp.course_fee}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Preferred Time</p>
                        <p className="font-medium">{selectedApp.preferred_batch_time || '-'}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Status Card */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
                  <div className="flex items-center mb-4">
                    <div className="p-2 rounded-full bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300 mr-3">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Application Status</h3>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Status</p>
                      <p className="font-medium capitalize">{selectedApp.status.replace('_', ' ')}</p>
                    </div>
                    {selectedApp.status === 'rejected' && (
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Rejection Reason</p>
                        <p className="font-medium">{selectedApp.rejection_reason || '-'}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Approved By Info Card */}
                {selectedApp.approved_by && (
                  <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
                    <div className="flex items-center mb-4">
                      <div className="p-2 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 mr-3">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Approval Information</h3>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Approved By</p>
                        <p className="font-medium">{selectedApp.approved_by.name}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Approved At</p>
                        <p className="font-medium">{new Date(selectedApp.approved_at).toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Referral Info Card */}
                {selectedApp.referred_by_user && (
                  <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
                    <div className="flex items-center mb-4">
                      <div className="p-2 rounded-full bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-300 mr-3">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-6-3a9 9 0 1118 0M6 12a9 9 0 10-18 0" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Referral Information</h3>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Referred By</p>
                        <p className="font-medium">{selectedApp.referred_by_user.name} ({selectedApp.referred_by_user.student_id})</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Payment Info Card */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 col-span-1 md:col-span-2">
                  <div className="flex items-center mb-4">
                    <div className="p-2 rounded-full bg-yellow-100 dark:bg-yellow-900 text-yellow-600 dark:text-yellow-300 mr-3">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Payment Information</h3>
                  </div>
                  {selectedApp.payments && selectedApp.payments.length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                          <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Amount</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Transaction ID</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Method</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Mobile</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Paid At</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                          {selectedApp.payments.map((payment, index) => (
                            <tr key={index}>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                  payment.status === 'paid' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                                  payment.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                                  'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                                }`}>
                                  {payment.status}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{payment.amount || '-'}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{payment.transaction_id || '-'}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{payment.method || '-'}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{payment.mobile || '-'}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                                {payment.paid_at ? new Date(payment.paid_at).toLocaleString() : '-'}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="text-center py-4 text-gray-500 dark:text-gray-400">
                      No payment information available.
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => openConfirmModal('approve', selectedApp)}
                  disabled={isFinalStatus(selectedApp.status)}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 transition 
                    ${isFinalStatus(selectedApp.status) ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Approve
                </button>

                <button
                  onClick={() => openConfirmModal('reject', selectedApp)}
                  disabled={isFinalStatus(selectedApp.status)}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 transition 
                    ${isFinalStatus(selectedApp.status) ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Reject
                </button>

                <a
                  href={route('dashboard.applications.downloadPdf', { application: selectedApp.id })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 transition"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download PDF
                </a>

                <button
                  onClick={closeViewModal}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 border border-gray-300 dark:border-gray-600 rounded-md transition"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Close
                </button>
              </div>
            </div>
          </Modal>
        )}

        {/* Confirmation Modal */}
        {confirmModalOpen && (
          <Modal show={confirmModalOpen} onClose={closeConfirmModal} maxWidth="md">
            <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-xl">
              <div className="flex items-start">
                <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-100 dark:bg-red-900 sm:mx-0 sm:h-10 sm:w-10">
                  <svg className="h-6 w-6 text-red-600 dark:text-red-400" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <div className="mt-0 ml-4 text-left">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                    {confirmTitle}
                  </h3>
                  <div className="mt-2">
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {confirmMessage}
                    </p>
                  </div>
                </div>
              </div>

              {(confirmAction === 'reject' || confirmAction === 'reject_selected') && (
                <div className="mt-4">
                  <label htmlFor="rejectionReason" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Rejection Reason
                  </label>
                  <select
                    id="rejectionReason"
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    className="w-full p-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  >
                    <option value="">-- Select Rejection Reason --</option>
                    <option value="incomplete_documents">Incomplete Documents</option>
                    <option value="eligibility_criteria_not_met">Eligibility Criteria Not Met</option>
                    <option value="payment_issue">Payment Issue</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              )}

              <div className="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse">
                <button
                  type="button"
                  onClick={handleConfirm}
                  disabled={confirmDisabled}
                  className={`w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 text-base font-medium text-white sm:ml-3 sm:w-auto sm:text-sm transition ${confirmDisabled ? 'bg-gray-400 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500'}`}
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={closeConfirmModal}
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 dark:border-gray-600 shadow-sm px-4 py-2 bg-white dark:bg-gray-700 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:w-auto sm:text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          </Modal>
        )}
      </div>
    </AppLayout>
  );
}