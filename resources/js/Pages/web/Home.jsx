import { Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import PublicLayout from '@/layouts/web/PublicLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, Award, Users, PlayCircle, Star, Briefcase, Computer, 
  ChevronLeft, ChevronRight, Check, GraduationCap, Globe, Code, 
  Paintbrush, Megaphone, Film, Languages, Server, Lock, ArrowRight,
  Clock, Video, FileText, Calendar, Bookmark, Phone, Mail, MapPin
} from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import CourseCard from '@/components/web/CourseCard';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import axios from 'axios';
import { useEffect, useState } from 'react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const MotionCard = motion(Card);
const MotionDiv = motion.div;

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const bounceIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 }
};

export default function Home() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    axios.get('/courses-view')
      .then(response => {
        setCourses(response.data);
      })
      .catch(error => {
        console.error('Error fetching courses:', error);
      });
  }, []);

  const courseCategories = [
    { value: 'all', label: 'All Courses', icon: <BookOpen className="w-5 h-5 mr-2" /> },
    { value: 'graphic-multimedia', label: 'Graphic & Multimedia', icon: <Paintbrush className="w-5 h-5 mr-2" /> },
    { value: 'web-software', label: 'Web & Software', icon: <Code className="w-5 h-5 mr-2" /> },
    { value: 'digital-marketing', label: 'Digital Marketing', icon: <Megaphone className="w-5 h-5 mr-2" /> },
    { value: '3d-animation', label: '3D Animation', icon: <Film className="w-5 h-5 mr-2" /> },
  ];

const testimonials = [
  {
    name: 'Md Alauddin (Batch- 30)',
    role: 'Merchant Mariner, Nathalin shipping company Singapore',
    story: 'The practical computer training helped me manage ship systems efficiently. The instructors were knowledgeable and supportive throughout my learning journey. Highly recommended!',
    avatar: 'images/Student_review/Alauddin_30.jpg',
    rating: 5
  },
  {
    name: 'Md. Minhazur Rahman (Batch- 28)',
    role: 'Bangladesh Army, 34 East Bengal Regiment Rangpur Cantonment.',
    story: 'Excellent graphics and office management course! The skills I learned help me create professional military presentations and documents daily.',
    avatar: 'images/Student_review/Minhaz_28.jpg',
    rating: 5
  },
  {
    name: 'Sabuj Uddin Yapatihar (Batch- 26)',
    role: 'Assistant Manager (Doctor\'s Avocation Lounge), Chittagong Medical College Hospital.',
    story: 'The office management training transformed my organizational skills. I now handle hospital administration with much more confidence and efficiency.',
    avatar: 'images/Student_review/Sabuj_26.jpg',
    rating: 4.5
  },
  {
    name: 'Md. Abdul Kaiser (Batch- 46)',
    role: 'Assistant Teacher, Najukulchum Sunnia Dakhil Madrasa, Adarsha Para, Sikalbaha, Karnaphuli, Chittagong.',
    story: 'Practical office skills helped me streamline madrasa administration. The course content was perfectly tailored for professional environments.',
    avatar: 'images/Student_review/Kaisar_46.jpg',
    rating: 4.5
  },
  {
    name: 'Muhammad Arman Ullah (Batch- 2023)',
    role: 'Doctor',
    story: 'The computer science diploma complements my medical practice perfectly. I manage digital patient records effortlessly thanks to this training.',
    avatar: 'images/Student_review/Arman_2023.jpg',
    rating: 4.5
  }
];

  const features = [
    {
      title: "Industry Expert Instructors",
      description: "Learn from professionals with real-world experience in top tech companies.",
      icon: <Users className="w-8 h-8" />
    },
    {
      title: "Project-Based Learning",
      description: "Build a portfolio of real projects that demonstrate your skills to employers.",
      icon: <Briefcase className="w-8 h-8" />
    },
    {
      title: "Job Placement Support",
      description: "Get career guidance, resume reviews, and interview preparation assistance.",
      icon: <Award className="w-8 h-8" />
    },
    {
      title: "Flexible Learning Options",
      description: "Choose from online, offline, or hybrid learning modes to fit your schedule.",
      icon: <BookOpen className="w-8 h-8" />
    }
  ];

  const stats = [
    { value: "42,000+", label: "Successful Students" },
    { value: "45+", label: "Total Courses" },
    { value: "16+", label: "Years of Experience" },
    { value: "67%", label: "Job Placement Rate" }
  ];

  return (
    <PublicLayout>
      {/* SEO Metadata */}
      <Head>
        <title>Chittagong Computer Technology Institute | Leading IT Training Center</title>
        <meta name="description" content="Join Chittagong's premier IT training institute offering industry-relevant courses in web development, graphic design, digital marketing, and more. Start your tech career today." />
        <meta name="keywords" content="IT training, computer courses, web development, graphic design, digital marketing, Chittagong, Bangladesh, tech education" />
        <meta property="og:title" content="Chittagong Computer Technology Institute | Leading IT Training Center" />
        <meta property="og:description" content="Join Chittagong's premier IT training institute offering industry-relevant courses in web development, graphic design, digital marketing, and more." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourinstitute.com" />
        <link rel="canonical" href="https://yourinstitute.com" />
      </Head>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 to-gray-800 text-white overflow-hidden" aria-label="Institute Introduction">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-purple-500/30"></div>
        </div>

        {/* Animated floating elements */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary rounded-full opacity-10 blur-2xl"
          animate={{
            x: [0, 20, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            repeatType: "mirror",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-purple-500 rounded-full opacity-10 blur-2xl"
          animate={{
            x: [0, -20, 0],
            y: [0, 20, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            repeatType: "mirror",
            delay: 2,
          }}
        />

        <div className="container mx-auto flex min-h-screen items-center px-4 text-center relative z-10 py-32">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="mb-6">
                <motion.span 
                  className="inline-block px-4 py-1 text-sm font-medium rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  🚀 Leading IT Training Institute
                </motion.span>
              </div>
              
              <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl">
                <motion.span 
                  className="block"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  Build Your Future with
                </motion.span>
                <motion.span 
                  className="relative mt-2 block"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  <span className="relative z-10 bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-400">
                    Cutting-Edge Tech Skills
                  </span>
                </motion.span>
              </h1>
              
              <motion.p
                className="mt-8 text-xl text-gray-300 sm:max-w-xl sm:mx-auto md:mt-8 md:text-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                Join Karnaphuli's "Chittagong Computer Technology Institute" and launch your career in the digital world with hands-on, industry-relevant training.
              </motion.p>
              
              <motion.div
                className="mt-10 flex flex-col sm:flex-row gap-4 sm:justify-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <Link href="/courses">
                <Button 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/30 transform hover:scale-105 transition-all duration-300"
                >
                  Explore Courses
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                </Link>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="text-white border-white/50 hover:bg-white/10 backdrop-blur-sm transform hover:scale-105 transition-all duration-300"
                >
                  <PlayCircle className="mr-2 h-5 w-5" />
                  Watch Our Story
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 -mt-12" aria-label="Our Achievements">
        <div className="container mx-auto px-4">
          <MotionDiv
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {stats.map((stat, index) => (
              <MotionDiv
                key={index}
                variants={bounceIn}
                className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-xl border border-gray-100 dark:border-gray-800 backdrop-blur-sm"
              >
                <p className="text-3xl font-bold text-primary">{stat.value}</p>
                <p className="text-gray-600 dark:text-gray-300 mt-2">{stat.label}</p>
              </MotionDiv>
            ))}
          </MotionDiv>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900" aria-labelledby="featured-courses-heading">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-3 py-1 text-sm font-medium rounded-full bg-primary/10 text-primary mb-4">
              Popular Courses
            </span>
            <h2 id="featured-courses-heading" className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              Start Learning <span className="text-primary">In-Demand</span> Skills
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
              Choose from our industry-relevant courses designed to launch your tech career.
            </p>
          </motion.div>
          
          <div className="relative">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={30}
              slidesPerView={1}
              navigation
              pagination={{ clickable: true }}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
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
                  spaceBetween: 30,
                },
              }}
              className="pb-12"
            >
              {courses.map((course, index) => (
                <SwiperSlide key={index}>
                  <article>
                    <Link href={`/courses/${course.course_id}`}>
                      <MotionCard
                        className="overflow-hidden border border-gray-200 dark:border-gray-800 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1 h-full"
                        variants={cardVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                      >
                        <div className="relative h-48 overflow-hidden">
                          <img
                            src={course.image}
                            alt={`${course.title} course at Chittagong Computer Technology Institute`}
                            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent"></div>
                          <span className="absolute top-4 right-4 px-3 py-1 text-xs font-medium rounded-full bg-primary text-white">
                            Featured
                          </span>
                        </div>
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
                              <Clock className="w-4 h-4 mr-1" /> {course.duration}
                            </span>
                            <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
                              <Video className="w-4 h-4 mr-1" /> {course.lessons}
                            </span>
                          </div>
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{course.title}</h3>
                          <div className="flex items-center mt-4">
                            <span className="text-red-500 font-bold">৳{course.course_fee}</span>
                          </div>
                        </CardContent>
                        <CardFooter className="p-6 pt-0">
                          <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary/10">
                            View Details
                          </Button>
                        </CardFooter>
                      </MotionCard>
                    </Link>
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          
          <div className="text-center mt-8">
            <Link href="/courses">
              <Button 
                variant="outline" 
                className="border-primary text-primary hover:bg-primary/10 group"
                size="lg"
              >
                Browse All Courses
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-gray-900" aria-labelledby="features-heading">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-3 py-1 text-sm font-medium rounded-full bg-primary/10 text-primary mb-4">
              Why Choose Us
            </span>
            <h2 id="features-heading" className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              Your <span className="text-primary">Success</span> Is Our Priority
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
              We provide everything you need to launch a successful tech career.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <MotionCard
                key={index}
                className="p-8 rounded-xl border border-gray-100 dark:border-gray-800 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-gradient-to-b from-white/50 to-white/0 dark:from-gray-800/50 dark:to-gray-900/0"
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="flex flex-col items-start text-left">
                  <div className="mb-6 p-3 rounded-lg bg-primary/10 text-primary">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
                </div>
              </MotionCard>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Environment Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900" aria-labelledby="learning-environment-heading">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-3 py-1 text-sm font-medium rounded-full bg-primary/10 text-primary mb-4">
                Our Learning Environment
              </span>
              <h2 id="learning-environment-heading" className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl mb-6">
                Experience <span className="text-primary">Interactive</span> Learning
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
                Our modern labs and hands-on approach ensure you gain practical skills that employers value.
              </p>
              
              <ul className="space-y-4">
                {[
                  "State-of-the-art computer labs",
                  "1:1 mentorship sessions",
                  "Live project experience",
                  "Industry networking opportunities",
                  "Career counseling services"
                ].map((item, index) => (
                  <motion.li 
                    key={index} 
                    className="flex items-start"
                    variants={itemVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <div className="flex-shrink-0 mt-1">
                      <div className="flex items-center justify-center h-6 w-6 rounded-full bg-primary/10 text-primary">
                        <Check className="h-4 w-4" />
                      </div>
                    </div>
                    <span className="ml-3 text-gray-700 dark:text-gray-300">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-video">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary to-purple-600 opacity-20"></div>
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1471&q=80"
                  alt="Students learning at Chittagong Computer Technology Institute"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button 
                    size="lg" 
                    className="rounded-full h-16 w-16 bg-white text-primary shadow-lg hover:bg-white/90"
                    aria-label="Play video about our institute"
                  >
                    <PlayCircle className="h-8 w-8" />
                  </Button>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/10 rounded-2xl -z-10 hidden lg:block"></div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-purple-500/10 rounded-2xl -z-10 hidden lg:block"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white dark:bg-gray-900" aria-labelledby="testimonials-heading">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-3 py-1 text-sm font-medium rounded-full bg-primary/10 text-primary mb-4">
              Success Stories
            </span>
            <h2 id="testimonials-heading" className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              What Our <span className="text-primary">Students</span> Say
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
              Hear from our alumni who transformed their careers with our programs.
            </p>
          </motion.div>
          
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            breakpoints={{
              768: { slidesPerView: 2 },
            }}
            className="pb-12"
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index}>
                <MotionCard 
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="h-full border border-gray-100 dark:border-gray-800 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300"
                >
                  <CardContent className="p-8">
                    <div className="flex items-start">
                      <div className="flex-shrink-0 mr-6">
                        <Avatar className="h-16 w-16">
                          <AvatarImage src={testimonial.avatar} alt={`${testimonial.name}'s profile picture`} />
                          <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                      </div>
                      <div>
                        <div className="flex items-center mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`h-5 w-5 ${i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 dark:text-gray-600'}`}
                              aria-hidden="true"
                            />
                          ))}
                          <span className="sr-only">{testimonial.rating} out of 5 stars</span>
                        </div>
                        <blockquote className="text-gray-600 dark:text-gray-300 italic mb-6">
                          "{testimonial.story}"
                        </blockquote>
                        <div>
                          <p className="font-bold text-gray-900 dark:text-white">{testimonial.name}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.role}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </MotionCard>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-purple-600 text-white relative overflow-hidden" aria-label="Call to Action">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold sm:text-4xl mb-6">
              Ready to <span className="text-white">Transform</span> Your Career?
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-xl text-white/90">
              Join thousands of successful students who launched their tech careers with us.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/admission">
                <Button 
                  variant="secondary" 
                  className="px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-shadow"
                  size="lg"
                >
                  Enroll Now
                </Button>
              </Link>
              <Link href="/contact">
                <Button 
                  variant="outline" 
                  className="px-8 py-4 text-lg font-semibold border-white text-white hover:bg-white/10"
                  size="lg"
                >
                  Contact Advisor
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900" aria-labelledby="newsletter-heading">
        <div className="container mx-auto px-4 max-w-4xl">
          <MotionCard
            className="p-8 md:p-12 rounded-2xl bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 shadow-xl border border-gray-100 dark:border-gray-800 text-center"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Bookmark className="h-12 w-12 text-primary mx-auto mb-6" />
            <h3 id="newsletter-heading" className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Stay Updated with Our Courses
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-lg mx-auto">
              Subscribe to our newsletter to get updates on new courses, discounts, and career tips.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" aria-label="Subscribe to newsletter">
              <div className="flex-1">
                <Label htmlFor="email" className="sr-only">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Your email address"
                  className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700"
                  required
                />
              </div>
              <Button type="submit" className="bg-primary hover:bg-primary/90">
                Subscribe
              </Button>
            </form>
          </MotionCard>
        </div>
      </section>
    </PublicLayout>
  );
}