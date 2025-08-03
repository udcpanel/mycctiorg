import { usePage } from '@inertiajs/react';

export function useLocation(): string {
  return usePage().url.split('?')[0];
}
