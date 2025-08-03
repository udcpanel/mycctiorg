import { PropsWithChildren } from 'react';
import AppLayoutTemplate from '@/Layouts/app/app-sidebar-layout';
import { User } from '@/types';
import FlashMessage from '@/components/flashMessage/FlashMessage';

export default function AuthenticatedLayout({ user, header, children, flash }: PropsWithChildren<{ user: User, header?: React.ReactNode, flash?: any }>) {
    return (
        <AppLayoutTemplate user={user} header={header} >
            <FlashMessage />
            {children}
        </AppLayoutTemplate>
    );
}
