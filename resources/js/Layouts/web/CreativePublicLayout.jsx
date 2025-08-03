import { useState, useEffect, useRef } from 'react';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';

export default function CreativePublicLayout({ children }) {
  const [scrolled, setScrolled] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const lastScrollY = useRef(0);

  const TOPBAR_HEIGHT = 40;
  const NAVBAR_HEIGHT = 56;
  const SCROLL_TRIGGER = TOPBAR_HEIGHT + NAVBAR_HEIGHT;

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > SCROLL_TRIGGER);
      lastScrollY.current = currentScrollY;
    };

    setScrolled(window.scrollY > SCROLL_TRIGGER); // ensure correct on page load
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Topbar */}
      <div className="bg-[#FF2323] text-white text-sm h-[40px] flex justify-between items-center px-4 md:px-12 font-medium">
        <div className="space-x-4">
          <a href="mailto:info@creativeitinstitute.com" target="_blank" rel="noopener noreferrer">
            info@creativeitinstitute.com
          </a>
          <span>|</span>
          <a href="tel:+8801777123456" target="_blank" rel="noopener noreferrer">
            +880 1777 123 456
          </a>
        </div>
        <div className="hidden md:flex items-center space-x-4">
          <a href="#" aria-label="Facebook">FB</a>
          <a href="#" aria-label="YouTube">YT</a>
        </div>
      </div>

      {/* Main Navbar */}
      <header
        className={`z-50 w-full transition-all duration-300 ease-in-out ${
          scrolled
            ? 'fixed top-0 bg-white shadow-md dark:bg-gray-900 animate-slide-down'
            : 'relative bg-white dark:bg-gray-900'
        }`}
      >
        <div className="flex items-center justify-between px-4 md:px-12 py-3">
          <Link href="/" className="text-lg font-bold tracking-wide text-gray-800 dark:text-white">
            Chittagong Computer Technology Institute
          </Link>
          <div className="hidden md:flex space-x-6 text-sm font-medium">
            <Link href="/" className="hover:text-primary">Home</Link>
            <Link href="/courses" className="hover:text-primary">Courses</Link>
            <Link href="/admission" className="hover:text-primary">Admission</Link>
            <Link href="/success-stories" className="hover:text-primary">Success Stories</Link>
            <Link href="/about" className="hover:text-primary">About</Link>
            <Link href="/contact" className="hover:text-primary">Contact</Link>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <Button size="sm" variant="outline" className="text-sm">Login</Button>
            <Button size="sm" className="text-sm bg-[#FF2323] hover:bg-red-600">Apply Now</Button>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger>
                <Menu />
              </SheetTrigger>
              <SheetContent side="left" className="w-64 sm:w-80">
                <div className="p-4 space-y-4">
                  <Link href="/" onClick={() => setSheetOpen(false)} className="block text-sm font-medium">Home</Link>
                  <Link href="/courses" onClick={() => setSheetOpen(false)} className="block text-sm font-medium">Courses</Link>
                  <Link href="/admission" onClick={() => setSheetOpen(false)} className="block text-sm font-medium">Admission</Link>
                  <Link href="/success-stories" onClick={() => setSheetOpen(false)} className="block text-sm font-medium">Success Stories</Link>
                  <Link href="/about" onClick={() => setSheetOpen(false)} className="block text-sm font-medium">About</Link>
                  <Link href="/contact" onClick={() => setSheetOpen(false)} className="block text-sm font-medium">Contact</Link>
                  <div className="pt-4 border-t">
                    <Button size="sm" variant="outline" className="w-full text-sm">Login</Button>
                  </div>
                  <Button size="sm" className="w-full bg-[#FF2323] hover:bg-red-600 text-sm">Apply Now</Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Spacer to prevent layout shift */}
      <div style={{ height: scrolled ? `${NAVBAR_HEIGHT + 1}px` : '0px' }}></div>

      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="container mx-auto grid grid-cols-1 gap-8 px-4 py-12 md:grid-cols-2 md:px-6 lg:grid-cols-4">
          <div className="flex flex-col items-start gap-4">
            <Link href="#" className="flex items-center gap-2">
              <img src="/logo.svg" alt="Creative IT Institute" className="h-8" />
            </Link>
            <p className="text-sm text-gray-400">
              We are a leading IT training institute in Bangladesh, providing quality education to empower the youth.
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="text-sm hover:text-primary">About Us</Link></li>
              <li><Link href="/courses" className="text-sm hover:text-primary">Courses</Link></li>
              <li><Link href="success-stories" className="text-sm hover:text-primary">Success Stories</Link></li>
              <li><Link href="/contact" className="text-sm hover:text-primary">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-lg font-semibold">Contact Us</h4>
            <p className="text-sm text-gray-400">
              House #24, Road #13/A, Block #C, Banani, Dhaka-1213, Bangladesh
            </p>
            <p className="mt-2 text-sm text-gray-400">Phone: +880 1777 123456</p>
            <p className="mt-2 text-sm text-gray-400">Email: info@myccti.com.bd</p>
          </div>
          <div>
            <h4 className="mb-4 text-lg font-semibold">Follow Us</h4>
            <div className="flex gap-4">
              <Link href="#" className="text-gray-400 hover:text-primary">FB</Link>
              <Link href="#" className="text-gray-400 hover:text-primary">YT</Link>
              <Link href="#" className="text-gray-400 hover:text-primary">IG</Link>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 bg-gray-900 py-4">
          <div className="container mx-auto flex items-center justify-between px-4 md:px-6">
            <p className="text-sm text-gray-400">&copy; 2025 Chittagong Computer Technology Institute. All rights reserved.</p>
            <div className="flex gap-4">
              <Link href="#" className="text-sm text-gray-400 hover:text-primary">Privacy Policy</Link>
              <Link href="#" className="text-sm text-gray-400 hover:text-primary">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
