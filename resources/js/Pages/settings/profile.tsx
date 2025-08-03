import { type BreadcrumbItem, type SharedData } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { Transition } from '@headlessui/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import UpdateProfileInformation from './partials/UpdateProfileInformation';
import StudentProfileInformation from './partials/StudentProfileInformation';
import DeleteUserAccount from './partials/DeleteUserAccount';
import AppLayout from '@/Layouts/app-layout';
import SettingsLayout from '@/Layouts/settings/layout';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Profile settings',
        href: '/settings/profile',
    },
];

export default function Profile({ mustVerifyEmail, status }: { mustVerifyEmail: boolean; status?: string }) {
    const { auth } = usePage<SharedData>().props;
    const isStudent = auth.user.student_id !== null;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Profile settings" />

            <SettingsLayout>
                <Tabs defaultValue="profile-information" className="space-y-6">
                    <TabsList>
                        <TabsTrigger value="profile-information">Profile Information</TabsTrigger>
                        {isStudent && (
                            <TabsTrigger value="student-profile-information">Student Profile Information</TabsTrigger>
                        )}
                        <TabsTrigger value="delete-account">Delete Account</TabsTrigger>
                    </TabsList>
                    <TabsContent value="profile-information">
                        <UpdateProfileInformation mustVerifyEmail={mustVerifyEmail} status={status} />
                    </TabsContent>
                    {isStudent && (
                        <TabsContent value="student-profile-information">
                            <StudentProfileInformation />
                        </TabsContent>
                    )}
                    <TabsContent value="delete-account">
                        <DeleteUserAccount />
                    </TabsContent>
                </Tabs>
            </SettingsLayout>
        </AppLayout>
    );
}