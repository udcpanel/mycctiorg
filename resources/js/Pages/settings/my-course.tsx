import { Head } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

import HeadingSmall from '@/components/heading-small';
import { type BreadcrumbItem } from '@/types';

import AppLayout from '@/Layouts/app-layout';
import SettingsLayout from '@/Layouts/settings/layout';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'My Course settings',
        href: '/settings/my-course',
    },
];

type ApplicationData = {
    id: number;
    application_number: string;
    student_id: string;
    course_id: string;
    course_title: string;
    batch: string;
    created_at: string;
    course_fee: string;
    course?: {
        duration: string;
    } | null;
};

export default function MyCourse({ application }: { application: ApplicationData | null }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="My Course settings" />

            <SettingsLayout>
                <div className="space-y-6">
                    <HeadingSmall title="My Course" description="View your enrolled courses" />
                    {application ? (
                        <Card>
                            <CardHeader>
                                <CardTitle>Course Details</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm font-medium text-muted-foreground">Student ID</p>
                                        <p className="text-lg font-semibold">{application.student_id}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-muted-foreground">Application Number</p>
                                        <p className="text-lg font-semibold">{application.application_number}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-muted-foreground">Course ID</p>
                                        <p className="text-lg font-semibold">{application.course_id}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-muted-foreground">Course Title</p>
                                        <p className="text-lg font-semibold">{application.course_title}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-muted-foreground">Batch Number</p>
                                        <p className="text-lg font-semibold">{application.batch}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-muted-foreground">Applied At</p>
                                        <p className="text-lg font-semibold">{new Date(application.created_at).toLocaleDateString()}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-muted-foreground">Course Fee</p>
                                        <p className="text-lg font-semibold">{application.course_fee}</p>
                                    </div>
                                    {application.course?.duration && (
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">Course Duration</p>
                                            <p className="text-lg font-semibold">{application.course.duration}</p>
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    ) : (
                        <p>No course information found for this student.</p>
                    )}
                </div>
            </SettingsLayout>
        </AppLayout>
    );
}
