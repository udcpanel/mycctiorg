import { LucideIcon } from 'lucide-react';

import { LucideIcon } from 'lucide-react';

export interface Application {
    id: number;
    user_id: number;
    application_number: string;
    name: string;
    father_name: string | null;
    mother_name: string | null;
    date_of_birth: string | null;
    age: number | null;
    gender: string | null;
    nationality: string | null;
    photo_path: string | null;
    course_id: string | null;
    batch: string | null;
    preferred_batch_time: string | null;
    present_address: string | null;
    permanent_address: string | null;
    contact_number: string | null;
    email: string | null;
    educational_qualification: string | null;
    occupation: string | null;
    religion: string | null;
    nid_type: string | null;
    nid_or_birth_or_passport: string | null;
    referred_by: string | null;
    status: string;
    payment_status: string;
    transaction_id: string | null;
    paid_amount: number | null;
    rejection_reason: string | null;
    student_id: string | null;
    approved_by: number | null;
    created_at: string;
    updated_at: string;
}

export type User = {
  id: number;
  name: string;
  email: string;
  email_verified_at: string | null;
  created_at: string;
  updated_at: string;
  avatar?: string | null;
  student_id?: string | null;
  application?: Application | null;
};

export type SharedData = {
  auth: {
    user: User;
  };
  flash: {
    success?: string;
    error?: string;
  };
  name: string;
  quote?: {
    message: string;
    author: string;
  };
  sidebarOpen?: boolean;
};

export type NavItem = {
  title: string;
  href?: string; // optional for parent menu
  icon?: LucideIcon; // Make icon optional
  submenu?: NavItem[]; // ✅ optional submenu
};

export type BreadcrumbItem = {
  title: string;
  href?: string; // optional for current/active breadcrumb
};

export type FlashMessages = {
  success?: string;
  error?: string;
};

export type PaginationLinks = {
  url: string | null;
  label: string;
  active: boolean;
};