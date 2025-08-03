import React, { useState, useEffect } from 'react';
import { useForm } from '@inertiajs/react';

export default function Form({ course = null, onClose }) {
  const [imagePreview, setImagePreview] = useState(course?.image ? `/storage/${course.image}` : null);

  const { data, setData, post, processing, errors, reset } = useForm({
    title: '',
    course_id: '',
    description: '',
    duration: '',
    course_fee: '',
    category: '',
    lessons: '',
    image: null,
    discount: '',
    referral_commission: '',
    _method: 'post',
  });

  // Effect to update form when course prop changes
  useEffect(() => {
    if (course) {
      // Editing an existing course
      setImagePreview(course.image ? `/storage/${course.image}` : null);
      setData({
        title: course.title || '',
        course_id: course.course_id || '',
        description: course.description || '',
        duration: course.duration || '',
        course_fee: course.course_fee || '',
        category: course.category || '',
        lessons: course.lessons || '',
        discount: course.discount || '',
        referral_commission: course.referral_commission || '',
        image: null, // Image field is for upload only
        _method: 'put',
      });
    } else {
      // Creating a new course
      setImagePreview(null);
      reset(); // Resets to the initial values defined in useForm
    }
  }, [course]);


  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setData('image', file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const clearImage = () => {
    setData('image', null);
    setImagePreview(null);
  };

  const submit = (e) => {
    e.preventDefault();
    const url = course
      ? route('dashboard.course-list.update', { course_list: course.course_id })
      : route('dashboard.course-list.store');

    const formData = new FormData();
    Object.keys(data).forEach(key => {
        if (data[key] !== null) { // only append non-null values
            formData.append(key, data[key]);
        }
    });

    if (!data.image) { // If no new image, we should not send the image field
        formData.delete('image');
    }

    post(url, {
        data: formData,
        forceFormData: true,
        onSuccess: () => {
            reset();
            onClose();
        },
    });
  };

  return (
    <div className="p-6">
      <h2 className="text-lg font-semibold mb-4">{course ? 'Edit' : 'Create'} Course</h2>
      <form onSubmit={submit} className="grid gap-4">
        <Input label="Title" value={data.title} onChange={e => setData('title', e.target.value)} error={errors.title} />
        <Input label="Course ID" value={data.course_id} onChange={e => setData('course_id', e.target.value)} error={errors.course_id} />
        <Input label="Description" value={data.description} onChange={e => setData('description', e.target.value)} error={errors.description} />
        <Input label="Duration" value={data.duration} onChange={e => setData('duration', e.target.value)} error={errors.duration} />
        <Input label="Course Fee" value={data.course_fee} onChange={e => setData('course_fee', e.target.value)} error={errors.course_fee} />
        <Input label="Category" value={data.category} onChange={e => setData('category', e.target.value)} error={errors.category} />
        <Input label="Lessons" value={data.lessons} onChange={e => setData('lessons', e.target.value)} error={errors.lessons} />

        {/* Image Input with Preview */}
        <div className="flex flex-col">
          <label className="font-medium text-sm mb-1 text-gray-800 dark:text-gray-200">Image</label>
          {imagePreview && (
            <div className="mb-2">
              <img src={imagePreview} alt="Course Preview" className="w-32 h-32 object-cover rounded-md shadow-sm" />
              <button type="button" onClick={clearImage} className="mt-1 text-red-600 hover:text-red-800 text-sm">
                Clear Image
              </button>
            </div>
          )}
          <input
            type="file"
            onChange={handleImageChange}
            className="px-4 py-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary transition"
          />
          {errors.image && <span className="text-sm text-red-500 mt-1">{errors.image}</span>}
        </div>

        <Input label="Discount" value={data.discount} onChange={e => setData('discount', e.target.value)} error={errors.discount} />
        <Input label="Referral Commission" value={data.referral_commission} onChange={e => setData('referral_commission', e.target.value)} error={errors.referral_commission} adornment="%" />
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 dark:bg-gray-700 rounded hover:bg-gray-400 dark:hover:bg-gray-600 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-primary text-white rounded hover:bg-primary/90 transition"
            disabled={processing}
          >
            {course ? 'Update' : 'Create'}
          </button>
        </div>
      </form>
    </div>
  );
}

function Input({ label, value, onChange, error, type = 'text', adornment = null }) {
  return (
    <div className="flex flex-col">
      <label className="font-medium text-sm mb-1 text-gray-800 dark:text-gray-200">{label}</label>
      <div className="relative">
        <input
          type={type}
          {...(type !== 'file' && { value: value || '' })}
          onChange={onChange}
          className={`w-full px-4 py-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary transition ${adornment ? 'pr-10' : ''}`}
        />
        {adornment && (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <span className="text-gray-500 sm:text-sm">{adornment}</span>
            </div>
        )}
      </div>
      {error && <span className="text-sm text-red-500 mt-1">{error}</span>}
    </div>
  );
}
