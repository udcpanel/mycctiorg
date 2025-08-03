import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem, type PageProps } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { Layers,UsersRound,BookOpenCheck,UserPlus,BadgeDollarSign,CalendarSearch,LayoutGrid, GraduationCap, BookOpen, Folder, FileText, Users, DollarSign } from 'lucide-react';
import AppLogo from './app-logo';
import { route } from 'ziggy-js';


const mainNavItems: NavItem[] = [
    {
    title: 'Dashboard',
    href: route('dashboard'),
    icon: LayoutGrid,
  },
  {
    title: 'New Admission',
    href: route('dashboard.applications.index'),
    icon: UserPlus,
  },

  {
    title: 'User Management',
    href: route('dashboard.users.index'),
    icon: Users,
  },

  {
    title: 'Courses Management',
    href: route('dashboard.course-list.index'),
    icon: GraduationCap,
  },

  {
    title: 'Batches Management',
    href: route('dashboard.batches.index'),
    icon: UsersRound,
  },

  {
    title: 'Exam Management',
    icon: BookOpenCheck,
    submenu: [
      { title: 'Question Bank', href: route('dashboard.questions.index'), icon: Layers },
      { title: 'Exams Assign', href: route('dashboard.quizzes.index'), icon: BookOpen },
      { title: 'Student\'s Results', href: route('dashboard.student-results.index'), icon: CalendarSearch },
    ],
  },
  

  {
    title: 'Withdrawal Requests',
    href: route('dashboard.withdrawals.index'),
    icon: BadgeDollarSign, // Using NotebookText for now, can be changed
  },

  {
    title: 'Student Course Payment',
    href: route('dashboard.student-course-payment.index'),
    icon: DollarSign,
  },


  {
    title: 'Resources',
    icon: Folder,
    submenu: [
      { title: 'Docs', href: '#', icon: BookOpen },
      { title: 'Readme', href: '#', icon: FileText },
    ],
  },


];

const footerNavItems: NavItem[] = [
      {
        title: 'Docs',
        href: '#',
        icon: FileText,
      },

];

export function AppSidebar() {
    const { auth } = usePage<PageProps>().props;
    const isAdmin = auth.user?.role === 'admin';

    const adminOnlyItems = [
        'New Admission',
        'User Management',
        'Courses Management',
        'Batches Management',
        'Exam Management',
        'Withdrawal Requests',
        'Student Course Payment',
    ];

    const navItems = mainNavItems.filter(
        (item) => isAdmin || !adminOnlyItems.includes(item.title!)
    );

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/dashboard" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={navItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
