import { Head } from '@inertiajs/react';
import PublicLayout from '@/layouts/web/PublicLayout';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';


export default function About() {
  const [openFAQ, setOpenFAQ] = useState(null);

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const faqData = [
    {
      question: "What courses does CCTI offer?",
      answer: "CCTI offers a wide range of IT courses including Web Development, Graphics Design, Digital Marketing, Networking, and Office Application programs. Visit our \"Courses\" page for a detailed list."
    },
    {
      question: "Are your courses suitable for beginners?",
      answer: "Yes, many of our courses are designed for beginners with no prior IT knowledge. We also offer advanced courses for those looking to specialize or upgrade their skills."
    },
    {
      question: "Do you provide job placement assistance?",
      answer: "Absolutely! We have a dedicated career support team that provides guidance, resume building workshops, interview preparation, and connects students with potential employers through our network."
    },
    {
      question: "What are the class timings?",
      answer: "We offer flexible class timings including morning, afternoon, and evening batches to accommodate students and working professionals. Please contact us for the current schedule."
    },
    {
      question: "How can I enroll in a course?",
      answer: "You can enroll by visiting our institute directly, or by contacting us through phone or email. Our counselors will guide you through the admission process."
    }
  ];

  return (
    <PublicLayout>
      {/* SEO Metadata */}
      <Head>
        <title>About CCTI - Chittagong Computer Technology Institute | Leading IT Training Center</title>
        <meta name="description" content="Learn about Chittagong Computer Technology Institute (CCTI) - Chittagong's premier IT training center offering industry-relevant courses with 15+ years of experience and 85% placement rate." />
        <meta name="keywords" content="CCTI, Chittagong Computer Technology Institute, IT training Chittagong, computer courses Bangladesh, tech education, IT institute, computer training center" />
        <meta property="og:title" content="About CCTI - Chittagong Computer Technology Institute" />
        <meta property="og:description" content="Premier IT training institute in Chittagong offering industry-aligned courses with expert faculty and excellent placement records." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ccti.edu.bd/about" />
        <link rel="canonical" href="https://ccti.edu.bd/about" />
      </Head>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-red-800 via-red-700 to-red-900 py-32 text-white overflow-hidden" aria-labelledby="about-hero-heading">
        <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80')] bg-cover bg-center opacity-20"></div>
        
        <div className="container mx-auto px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 id="about-hero-heading" className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                Empowering Digital Futures
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-3xl mx-auto leading-relaxed">
              Chittagong Computer Technology Institute (CCTI) - Your Gateway to IT Excellence in Bangladesh's Premier Port City
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/courses"
                className="px-8 py-4 bg-white text-red-800 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                aria-label="Explore our programs"
              >
                Explore Programs
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#virtual-tour"
                className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-all duration-300"
                aria-label="Take a virtual tour"
              >
                Virtual Tour
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-24 bg-gray-50" aria-labelledby="mission-vision-heading">
        <div className="container mx-auto px-6 lg:px-8">
          <h2 id="mission-vision-heading" className="sr-only">Our Mission and Vision</h2>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12"
          >
            <article className="bg-white p-10 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 border-l-8 border-red-600">
              <div className="flex items-center mb-6">
                <div className="bg-red-100 p-3 rounded-full mr-4">
                  <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                  </svg>
                </div>
                <h3 className="text-3xl font-bold text-gray-900">Our Mission</h3>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed">
                To empower the youth of Chittagong with cutting-edge IT education that bridges the gap between academic knowledge and industry requirements. We cultivate digital competencies that transform students into highly competitive professionals ready for global opportunities.
              </p>
            </article>

            <article className="bg-white p-10 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 border-l-8 border-red-600">
              <div className="flex items-center mb-6">
                <div className="bg-red-100 p-3 rounded-full mr-4">
                  <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                  </svg>
                </div>
                <h3 className="text-3xl font-bold text-gray-900">Our Vision</h3>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed">
                To establish CCTI as the premier IT education hub in Southeast Bangladesh, recognized for producing world-class tech professionals who drive innovation and digital transformation across industries.
              </p>
            </article>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-red-700 to-red-800 text-white" aria-label="CCTI Achievements">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "12+", label: "Years Experience" },
              { value: "500+", label: "Students Trained" },
              { value: "7+", label: "Industry Experts" },
              { value: "85%", label: "Placement Rate" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="p-6 bg-white/10 backdrop-blur-sm rounded-xl"
              >
                <div className="text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-white" aria-labelledby="why-choose-heading">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-red-600 font-semibold uppercase tracking-wider">Why Choose Us</span>
            <h2 id="why-choose-heading" className="text-4xl md:text-5xl font-bold text-gray-900 mt-4">Excellence in IT Education</h2>
            <div className="w-24 h-1 bg-red-600 mx-auto mt-6"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: (
                  <svg className="w-12 h-12 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                  </svg>
                ),
                title: "Industry-Aligned Curriculum",
                description: "Courses designed with direct input from tech leaders to ensure relevance in today's job market."
              },
              {
                icon: (
                  <svg className="w-12 h-12 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                  </svg>
                ),
                title: "Expert Faculty",
                description: "Learn from professionals with 10+ years of industry experience and proven teaching expertise."
              },
              {
                icon: (
                  <svg className="w-12 h-12 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                  </svg>
                ),
                title: "Cutting-Edge Facilities",
                description: "High-performance computing labs with the latest hardware and software configurations."
              },
              {
                icon: (
                  <svg className="w-12 h-12 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                ),
                title: "Career Placement",
                description: "Dedicated placement cell with partnerships with 100+ local and international companies."
              }
            ].map((feature, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-gray-50 p-8 rounded-xl hover:bg-white hover:shadow-lg transition-all duration-300"
              >
                <div className="mb-6" aria-hidden="true">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>






{/* Team Section */}
<section className="py-24 bg-white" aria-labelledby="team-heading">
  <div className="container mx-auto px-6 lg:px-8">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center mb-16"
    >
      <span className="text-red-600 font-semibold uppercase tracking-wider">Our Experts</span>
      <h2 id="team-heading" className="text-4xl md:text-5xl font-bold text-gray-900 mt-4">Meet Our Leadership</h2>
      <div className="w-24 h-1 bg-red-600 mx-auto mt-6"></div>
    </motion.div>

    {/* Founder Row - Full Width with Side Content */}
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-20 bg-gradient-to-r from-red-50 to-white rounded-2xl shadow-lg overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3">
        <div className="lg:col-span-1 h-full">
          <img 
            src="images/team_images/founder.jpg" 
            alt="Abdullah Al Noman, Founder & Lead Instructor" 
            className="w-full h-full object-cover min-h-[400px]"
            loading="lazy"
          />
        </div>
        <div className="lg:col-span-2 p-8 md:p-12 flex flex-col justify-center">
          <div className="flex items-center mb-4">
            <h3 className="text-3xl font-bold text-gray-900">Abdullah Al Noman</h3>
            <span className="ml-4 px-3 py-1 text-sm font-semibold bg-red-600 text-white rounded-full">Founder & CEO</span>
          </div>
          <p className="text-xl text-red-600 font-medium mb-6">Lead Instructor | 15+ Years Experience</p>
          <p className="text-gray-600 mb-6 text-lg leading-relaxed">
            "When I founded Chittagong Computer Technology Institute (CCTI) in 2010, my vision was clear — to empower individuals with the IT skills needed to thrive in Bangladesh’s fast-growing digital economy. Today, CCTI stands as a testament to that mission, producing skilled professionals ready to lead the future."
          </p>
          <div className="flex flex-wrap gap-4 mb-6">
            <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">Curriculum Design</span>
            <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">Industry Partnerships</span>
          </div>
          <div className="flex space-x-4">
            <a href="#" aria-label="LinkedIn profile" className="text-gray-500 hover:text-red-600 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
            <a href="#" aria-label="Twitter profile" className="text-gray-500 hover:text-red-600 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
            </a>
            <a href="#" aria-label="Email contact" className="text-gray-500 hover:text-red-600 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 12.713l-11.985-9.713h23.971l-11.986 9.713zm-5.425-1.822l-6.575-5.329v12.501l6.575-7.172zm10.85 0l6.575 7.172v-12.501l-6.575 5.329zm-1.557 1.261l-3.868 3.135-3.868-3.135-8.11 8.848h23.956l-8.11-8.848z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </motion.div>

    {/* Instructors Row */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {[
        {
          name: "Mohammad Tareq",
          role: "Senior Web Instructor",
          bio: "Specializes in MERN stack development. 8+ years teaching experience.",
          image: "images/team_images/Instructor_Tareq.jpg",
          social: {
            linkedin: "#",
            twitter: "#",
            github: "#"
          }
        },
        {
          name: "Mohammad Mijbah",
          role: "Networks Specialist",
          bio: "CCNA certified with 12 years industry experience.",
          image: "images/team_images/Instructor_Mijbah.jpg",
          social: {
            linkedin: "#",
            twitter: "#",
            website: "#"
          }
        },
        {
          name: "Mohammad Imran",
          role: "Graphics Design Lead",
          bio: "Adobe Certified Expert with 7+ years in design education.",
          image: "images/team_images/Instructor_Imran.jpg",
          social: {
            linkedin: "#",
            behance: "#",
            dribbble: "#"
          }
        },
        {
          name: "Mohammad Sagar",
          role: "Digital Marketing Expert",
          bio: "Google Ads certified with proven student success stories.",
          image: "images/team_images/Instructor_Sagar.jpg",
          social: {
            linkedin: "#",
            twitter: "#",
            medium: "#"
          }
        }
      ].map((instructor, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          className="bg-white rounded-xl shadow-md overflow-hidden group hover:shadow-xl transition-shadow duration-300 flex flex-col"
        >
          <div className="h-60 overflow-hidden">
            <img 
              src={instructor.image} 
              alt={`${instructor.name}, ${instructor.role}`} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
          </div>
          <div className="p-6 flex-grow">
            <h3 className="text-xl font-bold text-gray-900 mb-1">{instructor.name}</h3>
            <p className="text-red-600 font-medium mb-3">{instructor.role}</p>
            <p className="text-gray-600 text-sm mb-4">{instructor.bio}</p>
          </div>
          <div className="px-6 pb-6">
            <div className="flex space-x-3">
              {instructor.social.linkedin && (
                <a href={instructor.social.linkedin} aria-label={`${instructor.name}'s LinkedIn`} className="text-gray-400 hover:text-red-600 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
              )}
              {instructor.social.twitter && (
                <a href={instructor.social.twitter} aria-label={`${instructor.name}'s Twitter`} className="text-gray-400 hover:text-red-600 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
              )}
              {instructor.social.github && (
                <a href={instructor.social.github} aria-label={`${instructor.name}'s GitHub`} className="text-gray-400 hover:text-red-600 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
              )}
              {instructor.social.behance && (
                <a href={instructor.social.behance} aria-label={`${instructor.name}'s Behance`} className="text-gray-400 hover:text-red-600 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14h-8.027c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988h-6.466v-14.967h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zm-3.466-8.988h3.584c2.508 0 2.906-3-.312-3h-3.272v3zm3.391 3h-3.391v3.016h3.341c3.055 0 2.868-3.016.05-3.016z"/>
                  </svg>
                </a>
              )}
              {instructor.social.website && (
                <a href={instructor.social.website} aria-label={`${instructor.name}'s Website`} className="text-gray-400 hover:text-red-600 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm-2 16h-2v-6h2v6zm-1-6.891c-.607 0-1.1-.496-1.1-1.109 0-.612.492-1.109 1.1-1.109s1.1.497 1.1 1.109c0 .613-.493 1.109-1.1 1.109zm8 6.891h-1.998v-2.861c0-1.881-2.002-1.722-2.002 0v2.861h-2v-6h2v1.093c.872-1.616 4-1.736 4 1.548v3.359z"/>
                  </svg>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      ))}
    </div>

    {/* CTA */}
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="text-center mt-16"
    >
      <a 
        href="#" 
        className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 transition-colors duration-300"
      >
        View All Faculty Members
        <svg className="ml-3 -mr-1 h-5 w-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
          <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </a>
    </motion.div>
  </div>
</section>




      {/* Testimonials Section */}
      <section className="py-24 bg-gray-50" aria-labelledby="testimonials-heading">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-red-600 font-semibold uppercase tracking-wider">Success Stories</span>
            <h2 id="testimonials-heading" className="text-4xl md:text-5xl font-bold text-gray-900 mt-4">What Our Alumni Say</h2>
            <div className="w-24 h-1 bg-red-600 mx-auto mt-6"></div>
          </motion.div>

          <Swiper
            modules={[Autoplay, Pagination]}
            loop={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 30,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 40,
              },
            }}
            className="w-full"
          >
            {[
              {
                quote: "CCTI transformed my career trajectory. The practical training I received gave me the confidence to land my dream job at a multinational tech firm.",
                name: "Md Alauddin (Batch- 30)",
                role: "Merchant Mariner, Nathalin shipping company Singapore",
                image: "images/Student_review/Alauddin_30.jpg"
              },
              {
                quote: "The industry connections I made through CCTI were invaluable. Within months of completing my course, I was recruited by a leading software company.",
                name: "Md. Minhazur Rahman (Batch- 28)",
                role: "Bangladesh Army, 34 East Bengal Regiment Rangpur Cantonment.",
                image: "images/Student_review/Minhaz_28.jpg"
              },
              {
                quote: "As someone with no prior tech background, CCTI's beginner-friendly approach helped me transition into a rewarding career in digital marketing.",
                name: "Sabuj Uddin Yapatihar (Batch- 26)",
                role: "Assistant Manager (Doctor's Avocation Lounge), Chittagong Medical College Hospital.",
                image: "images/Student_review/Sabuj_26.jpg"
              },
              {
                quote: "As someone with no prior tech background, CCTI's beginner-friendly approach helped me transition into a rewarding career in digital marketing.",
                name: "Md. Abdul Kaiser (Batch- 46)",
                role: "Assistant Teacher, Najukulchum Sunnia Dakhil Madrasa, Adarsha Para, Sikalbaha, Karnaphuli, Chittagong.",
                image: "images/Student_review/Kaisar_46.jpg"
              }
            ].map((testimonial, index) => (
              <SwiperSlide key={index}>
                <motion.article
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.2 }}
                  className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
                >
                  <div className="mb-6 text-red-500" aria-hidden="true">
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                  </div>
                  <blockquote className="text-gray-700 italic mb-8">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="flex items-center">
                    <img 
                      src={testimonial.image} 
                      alt={`${testimonial.name}, ${testimonial.role}`} 
                      className="w-12 h-12 rounded-full mr-4 object-cover" 
                      loading="lazy"
                    />
                    <div>
                      <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                      <p className="text-gray-600">{testimonial.role}</p>
                    </div>
                  </div>
                </motion.article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 bg-white" aria-labelledby="gallery-heading">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-red-600 font-semibold uppercase tracking-wider">Our Campus</span>
            <h2 id="gallery-heading" className="text-4xl md:text-5xl font-bold text-gray-900 mt-4">Explore CCTI</h2>
            <div className="w-24 h-1 bg-red-600 mx-auto mt-6"></div>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((item) => (
              <motion.figure
                key={item}
                whileHover={{ scale: 1.03 }}
                className="overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300"
              >
                <img 
                  src={`images/campus_images/${item}.jpg`}
                  alt={`CCTI campus photo ${item}`}
                  className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-gray-50" aria-labelledby="faq-heading">
        <div className="container mx-auto px-6 lg:px-8 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-red-600 font-semibold uppercase tracking-wider">Have Questions?</span>
            <h2 id="faq-heading" className="text-4xl md:text-5xl font-bold text-gray-900 mt-4">Frequently Asked Questions</h2>
            <div className="w-24 h-1 bg-red-600 mx-auto mt-6"></div>
          </motion.div>

          <div className="space-y-4">
            {faqData.map((faq, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-sm overflow-hidden"
              >
                <button
                  className={`flex justify-between items-center w-full p-6 text-left transition-all duration-300 ${openFAQ === index ? 'bg-red-50' : 'hover:bg-gray-50'}`}
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={openFAQ === index}
                  aria-controls={`faq-answer-${index}`}
                >
                  <h3 className="text-lg font-semibold text-gray-900">{faq.question}</h3>
                  <span className={`ml-4 transition-transform duration-300 ${openFAQ === index ? 'rotate-180' : ''}`}>
                    <ChevronDown className="w-5 h-5 text-red-600" />
                  </span>
                </button>
                {openFAQ === index && (
                  <motion.div
                    id={`faq-answer-${index}`}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-6"
                  >
                    <p className="text-gray-600">{faq.answer}</p>
                  </motion.div>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-red-700 to-red-800 text-white" aria-labelledby="cta-heading">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 id="cta-heading" className="text-4xl md:text-5xl font-bold mb-6">Ready to Transform Your Future?</h2>
            <p className="text-xl mb-10 max-w-2xl mx-auto opacity-90">
              Join Bangladesh's premier IT training institute and gain the skills that employers demand.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/admission"
                className="px-8 py-4 bg-white text-red-800 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                aria-label="Apply to CCTI"
              >
                Apply Now
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/contact"
                className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-all duration-300"
                aria-label="Contact CCTI admissions"
              >
                Contact Admissions
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </PublicLayout>
  );
}