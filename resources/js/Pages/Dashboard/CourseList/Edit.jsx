// --- Edit.jsx ---
import React from 'react';
import CourseForm from './Form';
import AppLayout from '@/Layouts/app-layout';
import { Head } from '@inertiajs/react';

export default function Edit({ course }) {
  return (
    <AppLayout>
      <Head title="Edit Course" />
      <CourseForm course={course} />
    </AppLayout>
  );
}