import React, { useEffect } from 'react';
import { useForm } from '@inertiajs/react';

export default function Form({ batch, onClose }) {
  const {
    data,
    setData,
    post,
    put,
    processing,
    errors,
    reset,
  } = useForm({
    batch_number: batch?.batch_number || '',
    batch_name: batch?.batch_name || '',
    batch_session: batch?.batch_session || '',
    admission_start_date: batch?.admission_start_date || '',
    admission_end_date: batch?.admission_end_date || '',
    is_admission_ongoing: batch?.is_admission_ongoing || false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const request = batch
      ? put(route('dashboard.batches.update', batch.id), {
          preserveScroll: true,
          onSuccess: () => onClose(),
        })
      : post(route('dashboard.batches.store'), {
          preserveScroll: true,
          onSuccess: () => onClose(),
        });
  };

  useEffect(() => {
    return () => reset();
  }, []);

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-6">
      <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
        {batch ? 'Edit Batch' : 'Add New Batch'}
      </h2>

      {/* Batch Number */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Batch Number <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={data.batch_number}
          onChange={(e) => setData('batch_number', e.target.value)}
          className="mt-1 block w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
        />
        {errors.batch_number && <p className="text-red-500 text-sm mt-1">{errors.batch_number}</p>}
      </div>

      {/* Batch Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Batch Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={data.batch_name}
          onChange={(e) => setData('batch_name', e.target.value)}
          className="mt-1 block w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
        />
        {errors.batch_name && <p className="text-red-500 text-sm mt-1">{errors.batch_name}</p>}
      </div>

      {/* Batch Session */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Batch Session <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={data.batch_session}
          onChange={(e) => setData('batch_session', e.target.value)}
          className="mt-1 block w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
        />
        {errors.batch_session && <p className="text-red-500 text-sm mt-1">{errors.batch_session}</p>}
      </div>

      {/* Admission Start Date */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Admission Start Date
        </label>
        <input
          type="date"
          value={data.admission_start_date}
          onChange={(e) => setData('admission_start_date', e.target.value)}
          className="mt-1 block w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
        />
        {errors.admission_start_date && (
          <p className="text-red-500 text-sm mt-1">{errors.admission_start_date}</p>
        )}
      </div>

      {/* Admission End Date */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Admission End Date
        </label>
        <input
          type="date"
          value={data.admission_end_date}
          onChange={(e) => setData('admission_end_date', e.target.value)}
          className="mt-1 block w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
        />
        {errors.admission_end_date && (
          <p className="text-red-500 text-sm mt-1">{errors.admission_end_date}</p>
        )}
      </div>

      {/* Is Admission Ongoing */}
      <div className="flex items-center space-x-2">
        <input
          type="checkbox"
          id="ongoing"
          checked={data.is_admission_ongoing}
          onChange={(e) => setData('is_admission_ongoing', e.target.checked)}
          className="rounded border-gray-300 dark:border-gray-600 dark:bg-gray-700"
        />
        <label htmlFor="ongoing" className="text-sm text-gray-700 dark:text-gray-300">
          Is Admission Ongoing?
        </label>
      </div>

      {/* Submit & Cancel */}
      <div className="mt-6 flex justify-end space-x-4">
        <button
          type="button"
          onClick={onClose}
          className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold px-4 py-2 rounded-lg transition"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={processing}
          className="px-4 py-2 bg-primary text-white rounded hover:bg-primary/90 transition"
        >
          {batch ? 'Update Batch' : 'Create Batch'}
        </button>
      </div>
    </form>
  );
}
