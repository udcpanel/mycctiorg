import React, { useEffect, useState } from 'react';
import { NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { ChevronRight } from 'lucide-react';
import clsx from 'clsx';

type Props = {
  items: NavItem[];
};

export function NavMain({ items }: Props) {
  const { url } = usePage();
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  // Auto-expand submenu if any subitem matches current URL
  useEffect(() => {
    items.forEach((item) => {
      // Check if current item is active
      const isActive = item.href && url.startsWith(item.href);
      
      // Check if any subitem is active
      const hasActiveChild = item.submenu?.some(
        (sub) => sub.href && url.startsWith(sub.href)
      );

      if (isActive || hasActiveChild) {
        setOpenMenu(item.title);
      }
    });
  }, [url, items]);

  const toggleSubmenu = (title: string) => {
    setOpenMenu((prev) => (prev === title ? null : title));
  };

  return (
    <nav className="space-y-1">
      {items.map((item) => {
        const hasSubmenu = !!item.submenu?.length;
        const isSubmenuOpen = openMenu === item.title;

        const isActive =
          (item.href && url.startsWith(item.href)) ||
          item.submenu?.some((sub) => sub.href && url.startsWith(sub.href));

        return (
          <div key={item.title}>
            {item.href && !hasSubmenu ? (
              <Link
                href={item.href || ''}
                className={clsx(
                  'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition',
                  isActive
                    ? 'bg-primary-600 text-white'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                )}
              >
                {item.icon && <item.icon className="w-5 h-5 shrink-0" />}
                <span>{item.title}</span>
              </Link>
            ) : (
              <div
                className={clsx(
                  'flex items-center justify-between px-4 py-2 rounded-lg text-sm font-medium transition cursor-pointer select-none',
                  isActive
                    ? 'bg-primary-600 text-white'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                )}
                onClick={() => hasSubmenu && toggleSubmenu(item.title)}
              >
                <div className="flex items-center gap-2">
                  {item.icon && <item.icon className="w-5 h-5 shrink-0" />}
                  <span>{item.title}</span>
                </div>
                {hasSubmenu && (
                  <ChevronRight
                    className={clsx(
                      'w-4 h-4 transition-transform duration-300',
                      isSubmenuOpen && 'rotate-90'
                    )}
                  />
                )}
              </div>
            )}

            {/* Submenu */}
            {hasSubmenu && (
              <div
                className={clsx(
                  'ml-6 mt-1 border-l-2 border-dashed border-primary-300 dark:border-primary-500 pl-3 space-y-1 overflow-hidden transition-all duration-300 ease-in-out',
                  isSubmenuOpen ? 'max-h-[500px]' : 'max-h-0'
                )}
              >
                {item.submenu!.map((sub) => {
                  const isSubActive = sub.href && url.startsWith(sub.href);
                  return (
                    <Link
                      key={sub.title}
                      href={sub.href || ''}
                      className={clsx(
                        'flex items-center gap-2 px-2 py-1.5 text-sm rounded-md transition relative group',
                        isSubActive
                          ? 'bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-white font-medium'
                          : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                      )}
                    >
                      <span
                        className={clsx(
                          'w-2 h-2 rounded-full shrink-0',
                          isSubActive
                            ? 'bg-primary-600 dark:bg-primary-400'
                            : 'bg-gray-300 dark:bg-gray-600 group-hover:bg-primary-400'
                        )}
                      />
                      {sub.icon && <sub.icon className="w-4 h-4 opacity-70" />}
                      <span>{sub.title}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}