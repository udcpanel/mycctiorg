import React, { useEffect, useState, useRef } from 'react';
import AppLogoIconFull from '@/components/app-logo-icon-full';
import { ChevronDown, ChevronUp, Menu, X } from 'lucide-react';
import { route } from 'ziggy-js';


export default function Navbar({ headerBg = '#FAF0F0' }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [animateClose, setAnimateClose] = useState(false);
  const [scrolled, setScrolled] = useState(false); // true after scroll past topbar+navbar height
  const [activeItem, setActiveItem] = useState('');
  const [openSub, setOpenSub] = useState(null);
  const lastScrollY = useRef(0);

  const location = typeof window !== 'undefined' ? window.location.pathname : '';

  const TOPBAR_HEIGHT = 40;
  const NAVBAR_HEIGHT = 56;
  const SCROLL_TRIGGER = TOPBAR_HEIGHT + NAVBAR_HEIGHT; // 96px

  const navItems = [
    { name: 'Home', path: route('home') },
    { name: 'About us', path: '/about' },
    { name: 'Admission Now', path: '/admission' },
    { name: 'Success story', path: '/success-stories' },
    { name: 'Contact', path: '/contact' },
    { name: 'Login', path: '/login' },
  ];

  const toggleMenu = () => {
    if (mobileOpen) {
      setAnimateClose(true);
      setTimeout(() => {
        setMobileOpen(false);
        setAnimateClose(false);
      }, 400);
    } else {
      setMobileOpen(true);
    }
  };

  const closeMenu = () => toggleMenu();

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Toggle scrolled if scroll past topbar+navbar height
      setScrolled(currentScrollY > SCROLL_TRIGGER);

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const matched = navItems.find(item => location.startsWith(item.path));
    setActiveItem(matched?.name || '');
  }, [location]);


  return (

    <>
      <header style={{ backgroundColor: headerBg }}>
      {/* Topbar - not fixed, scrolls with page */}
        <section
          className="w-full bg-[#FF2323] py-2 mb-1 text-sm font-medium text-white hidden sm:flex"
          style={{ height: TOPBAR_HEIGHT }}
        >
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-center gap-2">
              <div className="flex flex-wrap items-center gap-4">
                <a href="tel:01812315049" className="flex items-center space-x-1 hover:text-gray-300">
                  <img
                    src={window.AppBaseUrl + "images/custom_icon/call.png"}
                    alt="call"
                    className="w-4 h-4"
                  />
                  <span>01585450114</span>
                </a>
                <a href="mailto:ctgcomputer67@gmail.com" className="flex items-center space-x-1 hover:text-gray-300">
                  <img
                    src={window.AppBaseUrl + "images/custom_icon/top-mail.png"}
                    alt="mail"
                    className="w-4 h-4"
                  />
                  <span>ctgcomputer67@gmail.com</span>
                </a>
              </div>
              <div className="-mb-1">
                <a href="https://www.myccti.org" className="text-xs flex items-center gap-1 text-white">
                  <p>BN</p>
                  <p>EN</p>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Navbar */}
        <nav
          className={`w-full transition-all duration-700 py-4 ${
            scrolled
              ? 'fixed top-0 left-0 right-0 bg-white shadow-md slide-down z-60'
              : 'relative bg-transparent'
          }`}
          style={{
            height: NAVBAR_HEIGHT,
            // no marginTop because topbar scrolls away
          }}
        >
          <div className="container mx-auto px-4 flex items-center justify-between" style={{ height: '100%' }}>
            <div className="lg:hidden">
              <button onClick={toggleMenu} className="text-gray-800">
                {mobileOpen && !animateClose ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

            <div className="flex-1 flex justify-center lg:justify-start">
              <a href="/">
                <img
                  src={window.AppBaseUrl + "images/logo/logo-full.svg"}
                  className={`transition-all duration-500 ${scrolled ? 'h-25' : 'h-30'}`}
                  alt="Chittagong Computer Technology Institute"
                />
              </a>
            </div>

            <ul className="hidden lg:flex space-x-6 items-center text-base font-semibold text-gray-800">
              {navItems.map((item, index) => (
                <li key={index} className="group relative">
                  <a
                    href={item.path}
                    className={`transition-colors duration-300 relative inline-block ${
                      activeItem === item.name ? 'text-[#FF2323]' : 'hover:text-[#FF2323]'
                    }`}
                  >
                    {item.name}
                    <span
                      className={`absolute left-0 -bottom-1 h-[2px] w-0 bg-[#FF2323] group-hover:w-full transition-all duration-300 ${
                        activeItem === item.name ? 'w-full' : ''
                      }`}
                    ></span>
                  </a>
                  {item.submenu && (
                    <ul className="absolute left-0 top-full mt-2 w-48 bg-white shadow-lg rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:translate-y-1 transition-all duration-300 text-left">
                      {item.submenu.map((sub, i) => (
                        <li key={i}>
                          <a href={sub.path} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                            {sub.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
              <li>
                <a
                  href="/courses"
                  className="flex items-center space-x-2 bg-[#FF2323] text-white px-4 py-2 rounded hover:bg-red-700 transition"
                >
                  <img src={window.AppBaseUrl + "images/custom_icon/book.png"} alt="icon" className="w-5 h-5" />
                  <span>Browse Course</span>
                  <ChevronDown className="w-4 h-4" />
                </a>
              </li>
            </ul>
          </div>

          {(mobileOpen || animateClose) && (
            <>
              <div
                onClick={closeMenu}
                className={`fixed top-0 left-0 w-full h-screen z-40 ${
                  animateClose ? 'fade-out-overlay' : 'fade-in-overlay'
                }`}
              ></div>
              <div
                className={`fixed top-0 left-0 z-50 h-screen w-[90%] bg-[#FDEDED] shadow-xl flex flex-col justify-start pt-8 transition-all duration-400 ${
                  animateClose ? 'animate-slide-fade-out' : 'animate-slide-fade-in'
                }`}
                style={{
                  backgroundImage:
                    'url("images/custom_icon/offCanvasBg.png")',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                <div className="w-full px-4 flex justify-between items-center">
                  <div className="flex justify-center w-full">
                    <AppLogoIconFull showFull={true} size={100} />
                  </div>
                  <button onClick={closeMenu} className="text-gray-800 absolute right-4 top-4">
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <ul className="mt-6 px-6 space-y-4 text-lg font-semibold text-center w-full flex flex-col items-center">
                  {navItems.map((item, index) => (
                    <li key={index} className="w-full">
                      <div className="flex flex-col items-center w-full">
                        <a
                          href={item.path}
                          onClick={closeMenu}
                          className={`text-center w-full ${
                            activeItem === item.name ? 'text-[#FF2323]' : 'hover:text-[#FF2323] text-gray-900'
                          }`}
                        >
                          {item.name}
                        </a>
                        {item.submenu && (
                          <>
                            <button
                              onClick={() => setOpenSub(openSub === item.name ? null : item.name)}
                              className="text-sm mt-1"
                            >
                              {openSub === item.name ? <ChevronUp /> : <ChevronDown />}
                            </button>
                            {openSub === item.name && (
                              <ul className="mt-2 space-y-2 bg-[#fff6f6] rounded px-4 py-2">
                                {item.submenu.map((sub, i) => (
                                  <li key={i}>
                                    <a
                                      href={sub.path}
                                      onClick={closeMenu}
                                      className="block text-sm text-gray-700 hover:text-[#FF2323] text-center"
                                    >
                                      {sub.name}
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </>
                        )}
                      </div>
                    </li>
                  ))}
                  <li className="w-full">
                    <a
                      href="#"
                      className="flex justify-center items-center gap-2 bg-[#FF2323] text-white px-4 py-2 rounded hover:bg-red-700 transition w-full"
                    >
                      <img src={window.AppBaseUrl + "images/custom_icon/book.png"} alt="icon" className="w-5 h-5" />
                      Browse Course
                      <ChevronDown className="w-4 h-4" />
                    </a>
                  </li>
                </ul>
              </div>
            </>
          )}
        </nav>
      </header>
      <style>
        {`
          @keyframes slideFadeIn {
            0% { transform: translateX(-100%); opacity: 0; }
            100% { transform: translateX(0); opacity: 1; }
          }
          @keyframes slideFadeOut {
            0% { transform: translateX(0); opacity: 1; }
            100% { transform: translateX(-100%); opacity: 0; }
          }
          .animate-slide-fade-in {
            animation: slideFadeIn 0.4s ease-in-out forwards;
          }
          .animate-slide-fade-out {
            animation: slideFadeOut 0.4s ease-in-out forwards;
          }
          @keyframes fadeOverlayIn {
            0% { opacity: 0; }
            100% { opacity: 0.5; }
          }
          @keyframes fadeOverlayOut {
            0% { opacity: 0.5; }
            100% { opacity: 0; }
          }
          .fade-in-overlay {
            background-color: rgba(0,0,0,0.5);
            animation: fadeOverlayIn 0.4s ease-in-out forwards;
          }
          .fade-out-overlay {
            background-color: rgba(0,0,0,0.5);
            animation: fadeOverlayOut 0.4s ease-in-out forwards;
          }
          @keyframes slideDown {
            0% { transform: translateY(-100%); opacity: 0; }
            100% { transform: translateY(0); opacity: 1; }
          }
          .slide-down {
            animation: slideDown 0.6s ease-in-out forwards;
          }
        `}
      </style>
    </>
  );
}
