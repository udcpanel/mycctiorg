import { useEffect, useState } from 'react';
import { Link } from '@inertiajs/react';
import { cn } from '@/lib/utils';
import {
  User,
  Lock,
  Palette,
  DollarSign,
  Book,
  GraduationCap,
} from 'lucide-react';

const sidebarNavItems = [
  { title: 'Profile Info', href: '/settings/profile', icon: User },
  { title: 'Change Password', href: '/settings/password', icon: Lock },
  { title: 'Commission', href: '/settings/commission-profile', icon: DollarSign },
  { title: 'Appearance', href: '/settings/appearance', icon: Palette },
  { title: 'My Courses', href: '/settings/my-course', icon: Book },
  { title: 'Exams & Results', href: '/settings/my-exam', icon: GraduationCap },
];

export default function SettingsLayout({ children }) {
  const [currentPath, setCurrentPath] = useState('/');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentPath(window.location.pathname);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF0F0]">
      {/* Top Tabs Navigation */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl font-bold text-[#FF2323] py-4">Student Panel</h1>
          
          <nav className="flex space-x-1 overflow-x-auto scrollbar-hide">
            {sidebarNavItems.map(({ title, href, icon: Icon }) => {
              const isActive = currentPath === href;
              return (
                <Link key={href} href={href}>
                  <div
                    className={cn(
                      'flex items-center gap-2 px-4 py-3 border-b-2 transition-colors whitespace-nowrap',
                      isActive
                        ? 'border-[#FF2323] text-[#FF2323] font-semibold'
                        : 'border-transparent hover:border-gray-200 text-gray-600 hover:text-gray-800'
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm">{title}</span>
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main content */}
      <main className="flex-1">
        <div className="container mx-auto px-4 py-6">
          <div className="bg-white rounded-2xl shadow-md p-6 space-y-6">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}