import React, { useState, useEffect, useRef } from 'react';
import { Head, useForm, router, usePage } from '@inertiajs/react';
import AppLayout from '@/Layouts/app-layout';
import Modal from '@/Components/dashboard/Modal';
import FlashMessage from '@/Components/flashMessage/FlashMessage';
import { route } from 'ziggy-js';
import Form from './Form';

const breadcrumbs = [
  {
    title: 'Batches',
    href: route('dashboard.batches.index'),
  },
  {
    title: 'Batch List',
  },
];

export default function Index({ batches, filters }) {
  const [showModal, setShowModal] = useState(false);
  const [editingBatch, setEditingBatch] = useState(null);
  const [searchText, setSearchText] = useState(filters.search || '');
  const searchInput = useRef();
  const page = usePage();
  const flash = page.props?.flash || {};
  const [showFlash, setShowFlash] = useState(false);

  useEffect(() => {
    if (flash.success || flash.error) {
      setShowFlash(true);
      const timeout = setTimeout(() => setShowFlash(false), 3000);
      return () => clearTimeout(timeout);
    }
  }, [flash]);

  const openModal = (batch = null) => {
    setEditingBatch(batch);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingBatch(null);
  };

  const handleSearch = (e) => {
    setSearchText(e.target.value);
    router.get(
      route('dashboard.batches.index'),
      { ...filters, search: e.target.value },
      { preserveScroll: true, preserveState: true }
    );
  };

  const handleSort = (field) => {
    const isAsc = filters.sort === field && filters.direction === 'asc';
    router.get(
      route('dashboard.batches.index'),
      {
        ...filters,
        sort: field,
        direction: isAsc ? 'desc' : 'asc',
      },
      { preserveScroll: true }
    );
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-GB');
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Batch List" />
      <FlashMessage />

      <div className="p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
              Batch Management
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Manage all batch sessions in one place
            </p>
          </div>
          <button
            onClick={() => openModal()}
            className="text-green-600 hover:text-green-900 dark:hover:text-green-400 bg-green-50 dark:bg-green-900/30 hover:bg-green-100 dark:hover:bg-green-900/50 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors inline-flex items-center shadow-md"
          >
            ➕ Add New Batch
          </button>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4 mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="relative w-full sm:w-96">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                ref={searchInput}
                type="text"
                placeholder="Search batches..."
                value={searchText}
                onChange={handleSearch}
                className="pl-10 w-full rounded-lg border-gray-300 dark:border-gray-600 p-2.5 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {batches.total} {batches.total === 1 ? 'batch' : 'batches'} found
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">#</th>
                  {['batch_number', 'batch_name', 'batch_session', 'admission_start_date', 'admission_end_date', 'is_admission_ongoing'].map((field) => (
                    <th
                      key={field}
                      onClick={() => handleSort(field)}
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                    >
                      {field.replace(/_/g, ' ')}
                    </th>
                  ))}
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {batches.data.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="px-6 py-4 text-center text-gray-500 dark:text-gray-400">
                      No batches found. {searchText && 'Try a different search term.'}
                    </td>
                  </tr>
                ) : (
                  batches.data.map((batch, index) => (
                    <tr key={batch.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">{batches.from + index}</td>
                      <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">{batch.batch_number}</td>
                      <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">{batch.batch_name}</td>
                      <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">{batch.batch_session}</td>
                      <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">{formatDate(batch.admission_start_date)}</td>
                      <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">{formatDate(batch.admission_end_date)}</td>
                      <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                        {batch.is_admission_ongoing ? (
                          <span className="px-2 inline-flex text-xs font-semibold rounded-full bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400">
                            Ongoing
                          </span>
                        ) : (
                          <span className="px-2 inline-flex text-xs font-semibold rounded-full bg-gray-100 dark:bg-gray-900/30 text-gray-800 dark:text-gray-300">
                            Closed
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right text-sm font-medium">
                        <div className="flex justify-end space-x-2">
                          <button
                            onClick={() => openModal(batch)}
                            className="text-primary-600 hover:text-primary-900 dark:hover:text-primary-400 bg-primary-50 dark:bg-primary-900/30 hover:bg-primary-100 dark:hover:bg-primary-900/50 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
                          >
                            ✏️ Edit
                          </button>
                          <DeleteButton id={batch.id} />
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {batches.data.length > 0 && (
            <div className="bg-gray-50 dark:bg-gray-700 px-6 py-3 flex flex-col sm:flex-row items-center justify-between border-t border-gray-200 dark:border-gray-600">
              <div className="text-sm text-gray-500 dark:text-gray-400 mb-2 sm:mb-0">
                Showing <span className="font-medium">{batches.from}</span> to <span className="font-medium">{batches.to}</span> of{' '}
                <span className="font-medium">{batches.total}</span> batches
              </div>
              <div className="flex space-x-1">
                {batches.links.map((link, i) => (
                  <button
                    key={i}
                    disabled={!link.url}
                    onClick={() => {
                      if (link.url) {
                        router.visit(link.url);
                      }
                    }}
                    className={`px-3 py-1 rounded-md text-sm font-medium ${
                      link.active
                        ? 'bg-primary-600 text-white'
                        : 'text-gray-500 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
                    } ${!link.url ? 'opacity-50 cursor-not-allowed' : ''}`}
                    dangerouslySetInnerHTML={{ __html: link.label }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <Modal show={showModal} onClose={closeModal} maxWidth="lg">
        <Form batch={editingBatch} onClose={closeModal} />
      </Modal>
    </AppLayout>
  );
}

function DeleteButton({ id }) {
  const [confirm, setConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const { delete: destroy } = useForm();

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await destroy(`/dashboard/batches/${id}`);
    } catch (error) {
      console.error('Delete failed:', error);
    } finally {
      setIsDeleting(false);
      setConfirm(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setConfirm(true)}
        className="text-red-600 hover:text-red-900 dark:hover:text-red-400 bg-red-50 dark:bg-red-900/30 hover:bg-red-100 dark:hover:bg-red-900/50 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
      >
        🗑️ Delete
      </button>

      {confirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md mx-4 p-6 text-center border border-gray-200 dark:border-gray-700">
            {!isDeleting ? (
              <>
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-yellow-100 dark:bg-yellow-900/30 mb-4">
                  ⚠️
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Are you sure?
                </h2>
                <p className="text-gray-500 dark:text-gray-400">
                  This action cannot be undone.
                </p>
              </>
            ) : (
              <>
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 mb-4">
                  <svg className="animate-spin h-6 w-6 text-gray-600 dark:text-gray-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Deleting...
                </h2>
              </>
            )}

            <div className="mt-6 flex justify-center space-x-4">
              {!isDeleting && (
                <>
                  <button onClick={handleDelete} className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition">
                    Yes, Delete
                  </button>
                  <button onClick={() => setConfirm(false)} className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-4 py-2 rounded-lg font-semibold transition">
                    Cancel
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
