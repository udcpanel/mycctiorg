// resources/js/Layouts/PublicLayout.jsx
import { Head } from '@inertiajs/react';
import Navbar from '@/Layouts/web/Navbar';
import Footer from '@/Layouts/web/Footer';

export default function PublicLayout({ title, children }: { children: React.ReactNode; title: string}) {
  const location = typeof window !== 'undefined' ? window.location.pathname : '';

  let headerBg = '#FFFFFF'; // Default

  if (location === '/about') headerBg = '#FFFFFF';
  else if (location === '/home') headerBg = '#FFFFFF';
  else if (location === '/contact') headerBg = '#FFFFFF';

  return (
    <>
      <Head title={title || 'My Ccti'} />
      <Navbar headerBg={headerBg} />
      <main className="fw-full">{children}</main>
      <Footer/>
    </>
  );
}
