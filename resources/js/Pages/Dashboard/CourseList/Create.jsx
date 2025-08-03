// --- Create.jsx ---
import React from 'react';
import CourseForm from './Form';
import AppLayout from '@/Layouts/app-layout';
import { Head } from '@inertiajs/react';

export default function Create() {
  return (
    <AppLayout>
      <Head title="Create Course" />
      <CourseForm />
    </AppLayout>
  );
}