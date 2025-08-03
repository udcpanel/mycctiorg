// resources/js/Layouts/SettingsLayout.tsx
import { ReactNode } from 'react';
import { Head, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import AppLayout from './AppLayout';

interface Props {
    children: ReactNode;
    breadcrumbs?: BreadcrumbItem[];
}

const settingsLinks = [
    { name: 'Profile', href: '/settings/profile' },
    { name: 'Account', href: '/settings/account' },
    { name: 'My Exam', href: '/settings/my-exam' },
    { name: 'Notifications', href: '/settings/notifications' },
];

export default function SettingsLayout({ children, breadcrumbs = [] }: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="space-y-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-3">
                        <nav className="space-y-1">
                            {settingsLinks.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={({ active }) => 
                                        `block px-3 py-2 text-sm font-medium rounded-md hover:bg-gray-100 ${
                                            active ? 'bg-gray-100 text-primary' : 'text-gray-700'
                                        }`
                                    }
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </nav>
                    </div>
                    
                    <div className="lg:col-span-9">
                        {children}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}