import { Link } from '@inertiajs/react';
import React from 'react';

interface PaginationProps {
    links: Array<{ url: string | null; label: string; active: boolean }>;
}

export default function Pagination({ links }: PaginationProps) {
    return (
        <nav className="flex justify-center mt-4">
            <ul className="flex items-center -space-x-px h-10 text-base">
                {links.map((link, index) => (
                    <li key={index}>
                        <Link
                            href={link.url || '#'}
                            className={`flex items-center justify-center px-4 h-10 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white ${link.active ? 'z-10 text-blue-600 border-blue-300 bg-blue-50 hover:bg-blue-100 hover:text-blue-700 dark:border-gray-700 dark:bg-gray-700 dark:text-white' : ''} ${!link.url ? 'opacity-50 cursor-not-allowed' : ''}`}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                            preserveState
                            preserveScroll
                        />
                    </li>
                ))}
            </ul>
        </nav>
    );
}
