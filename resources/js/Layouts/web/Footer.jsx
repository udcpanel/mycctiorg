import React, { useEffect, useState } from 'react';
import { Link } from '@inertiajs/react';

const socialLinks = [
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/profile.php?id=61568126774747',
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
          </svg>
  },
  {
    name: 'YouTube',
    url: '#',
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
          </svg>
  },
  {
    name: 'WhatsApp',
    url: '#',
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.479 5.392 1.479 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
          </svg>
  }
];

export default function Footer() {
    const [isVisible, setIsVisible] = useState(false);

    const toggleVisibility = () => {
        if (window.pageYOffset > 300) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    useEffect(() => {
        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    useEffect(() => {
        // Only run on client-side
        if (typeof window === 'undefined') return;

        // Check if chat element exists
        const chatbox = document.getElementById('fb-customer-chat');
        if (!chatbox) return;

        // Set chat attributes
        chatbox.setAttribute('page_id', '475881052274666');
        chatbox.setAttribute('attribution', 'biz_inbox');
        chatbox.setAttribute('theme_color', '#20cef5');
        chatbox.setAttribute('logged_in_greeting', 'Hi! How can we help you?');
        chatbox.setAttribute('logged_out_greeting', 'Hi! How can we help you?');
        
        // Initialize Facebook SDK if not already loaded
        if (!window.FB) {
            window.fbAsyncInit = function() {
                FB.init({
                    xfbml: true,
                    version: 'v20.0'
                });
                
                // Debugging
                console.log('Facebook SDK initialized');
            };

            // Load the Facebook SDK script
            (function(d, s, id) {
                const element = d.getElementsByTagName(s)[0];
                if (d.getElementById(id)) return;
                const script = d.createElement(s);
                script.id = id;
                script.src = 'https://connect.facebook.net/en_US/sdk/xfbml.customerchat.js';
                script.async = true;
                script.defer = true;
                element.parentNode.insertBefore(script, element);
                
                // Debugging
                script.onload = () => console.log('Facebook Chat SDK loaded');
                script.onerror = (e) => console.error('Facebook Chat SDK failed to load', e);
            }(document, 'script', 'facebook-jssdk'));
        } else {
            // If FB is already loaded, just parse the chat plugin
            FB.XFBML.parse();
            console.log('Re-parsed Facebook plugins');
        }

        // Cleanup
        return () => {
            // Remove FB object to prevent memory leaks
            if (window.FB) {
                delete window.FB;
                delete window.fbAsyncInit;
            }
        };
    }, []);

    return (
        <>
            {/* Facebook Chat Widget */}
            <div id="fb-root"></div>
            <div 
                id="fb-customer-chat" 
                className="fb-customerchat"
                style={{ display: 'none' }} // Initially hidden - FB SDK will show it
            ></div>
            
            {/* Footer Content */}
            <footer className="bg-gray-900 text-white">
                <div className="container mx-auto grid grid-cols-1 gap-8 px-4 py-12 md:grid-cols-2 md:px-6 lg:grid-cols-4">
                    <div className="flex flex-col items-start gap-4">
                        <Link href="/" className="flex items-center gap-2">
                            <img 
                                src="images/logo/logo-dark.png" 
                                alt="Chittagong Computer Technology Institute" 
                                className="h-full" 
                                loading="lazy"
                            />
                        </Link>
                        <p className="text-sm text-gray-400">
                            We are a leading IT training institute in Karnaphuli, providing quality education to empower the youth.
                        </p>
                    </div>
                    
                    <div>
                        <h4 className="mb-4 text-lg font-semibold">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><Link href="/about" className="text-sm hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link href="/courses" className="text-sm hover:text-primary transition-colors">Courses</Link></li>
                            <li><Link href="/success-stories" className="text-sm hover:text-primary transition-colors">Success Stories</Link></li>
                            <li><Link href="/contact" className="text-sm hover:text-primary transition-colors">Contact</Link></li>
                        </ul>
                    </div>
                    
                    <div>
                        <h4 className="mb-4 text-lg font-semibold">Contact Us</h4>
                        <address className="not-italic text-sm text-gray-400">
                            College Bazar, Sikalbaha, Ward-7,<br />
                            Sikalbaha-4371, Sikalbaha,<br />
                            Karnaphuli, Chattogram.
                        </address>
                        <p className="mt-2 text-sm text-gray-400">Phone: +880 1585450114</p>
                        <p className="mt-2 text-sm text-gray-400">Email: ctgcomputer67@gmail.com</p>
                    </div>

                    <div>
                        <h4 className="mb-4 text-lg font-semibold">Follow Us</h4>
                        <div className="flex gap-4">
                            {socialLinks.map((social) => (
                                <Link 
                                    key={social.name}
                                    href={social.url} 
                                    aria-label={social.name}
                                    className="text-gray-400 hover:text-primary transition-colors"
                                >
                                    {social.icon}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 bg-gray-900 py-4">
                    <div className="container mx-auto flex flex-col items-center justify-between px-4 md:flex-row md:px-6">
                        <p className="text-sm text-gray-400">&copy; {new Date().getFullYear()} Chittagong Computer Technology Institute. All rights reserved.</p>
                        <div className="flex gap-4 mt-2 md:mt-0">
                            <Link href="/privacy" className="text-sm text-gray-400 hover:text-primary transition-colors">Privacy Policy</Link>
                            <Link href="/terms" className="text-sm text-gray-400 hover:text-primary transition-colors">Terms of Service</Link>
                        </div>
                    </div>
                    <div className="container mx-auto px-4 md:px-6">
                        <p className="text-xs text-gray-500 text-center mt-2">
                            Developed by <Link 
                                href="https://arif.udcpanel.xyz" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="hover:text-primary hover:underline transition-colors"
                            >
                                Md. Ariful Islam
                            </Link>
                        </p>
                    </div>
                </div>
            </footer>

            {/* Back to Top Button */}
            {isVisible && (
                <button 
                    onClick={scrollToTop}
                    className="fixed bottom-10 right-10 bg-primary text-white p-3 rounded-full shadow-lg hover:bg-primary-dark transition-all duration-300 z-50"
                    aria-label="Go to top"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                    </svg>
                </button>
            )}
        </>
    );
}