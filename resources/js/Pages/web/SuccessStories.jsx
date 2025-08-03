import { useState } from 'react';
import { motion } from 'framer-motion';
import { Head } from '@inertiajs/react';
import PublicLayout from '@/layouts/web/PublicLayout';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

// Sample data for success stories
const allStories = [
  {
    name: 'Md Alauddin (Batch- 30)',
    role: 'Merchant Mariner, Nathalin shipping company Singapore',
    category: 'Certificate in Computer Science',
    story: 'My Computer Science certificate helps me manage ship navigation systems and digital logistics efficiently during international voyages, combining tech skills with maritime operations.',
    avatar: 'images/Student_review/Alauddin_30.jpg',
  },
  {
    name: 'Md. Minhazur Rahman (Batch- 28)',
    role: 'Bangladesh Army, 34 East Bengal Regiment Rangpur Cantonment.',
    category: 'Diploma in Office and Graphics Design',
    story: 'My Office and Graphics Design diploma helps create military presentations, training materials, and manage administrative tasks with professional documentation and design skills.',
    avatar: 'images/Student_review/Minhaz_28.jpg',
  },
  {
    name: 'Sabuj Uddin Yapatihar (Batch- 26)',
    role: 'Assistant Manager (Doctor\'s Avocation Lounge), Chittagong Medical College Hospital.',
    category: 'Professional Office Management',
    story: 'Professional Office Management training helps me coordinate doctor schedules, manage medical records, and organize hospital events with efficient administrative systems.',
    avatar: 'images/Student_review/Sabuj_26.jpg',
  },
  {
    name: 'Md. Abdul Kaiser (Batch- 46)',
    role: 'Assistant Teacher, Najukulchum Sunnia Dakhil Madrasa, Adarsha Para, Sikalbaha, Karnaphuli, Chittagong.',
    category: 'Professional Office Management',
    story: 'My Office Management skills help organize school records, prepare teaching materials, and manage educational administration efficiently at our madrasa.',
    avatar: 'images/Student_review/Kaisar_46.jpg',
  },
  {
    name: 'Muhammad Arman Ullah',
    role: 'Doctor',
    category: 'Diploma in Computer Science',
    story: 'My Computer Science diploma helps manage digital patient records, analyze medical data, and operate hospital software systems effectively in my practice.',
    avatar: 'images/Student_review/Arman_2023.jpg',
  }
];

// Extract unique categories
const categories = ['All', ...Array.from(new Set(allStories.map((s) => s.category)))];

export default function SuccessStories() {
  const [visibleCount, setVisibleCount] = useState(3);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredStories =
    selectedCategory === 'All'
      ? allStories
      : allStories.filter((s) => s.category === selectedCategory);

  const visibleStories = filteredStories.slice(0, visibleCount);

  return (
    <PublicLayout>
      {/* SEO Metadata */}
      <Head>
        <title>Success Stories - Chittagong Computer Technology Institute (CCTI)</title>
        <meta name="description" content="Read inspiring success stories from alumni of Chittagong Computer Technology Institute (CCTI) who have built successful careers in Motion Graphics, Web Development, Digital Marketing and more." />
        <meta name="keywords" content="CCTI success stories, Chittagong Computer Technology Institute alumni, IT training success Bangladesh, student achievements, career success stories" />
        <meta property="og:title" content="Success Stories - Chittagong Computer Technology Institute" />
        <meta property="og:description" content="Inspiring career journeys of our successful alumni from various IT fields" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ccti.edu.bd/success-stories" />
        <link rel="canonical" href="https://ccti.edu.bd/success-stories" />
      </Head>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800" aria-labelledby="success-stories-heading">
        <div className="container mx-auto px-4 md:px-6">
          {/* Header */}
          <div className="flex flex-col items-center text-center space-y-4 mb-10">
            <h1 id="success-stories-heading" className="text-3xl sm:text-5xl font-bold text-gray-900 dark:text-white">
              Our Success Stories
            </h1>
            <p className="max-w-2xl text-gray-600 dark:text-gray-400 text-lg">
              Hear from our successful alumni at Chittagong Computer Technology Institute (CCTI) who have
              built rewarding careers in the IT industry.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-10" role="tablist" aria-label="Filter success stories by category">
            {categories.map((cat) => (
              <Button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setVisibleCount(3);
                }}
                variant={cat === selectedCategory ? 'default' : 'outline'}
                role="tab"
                aria-selected={cat === selectedCategory}
                aria-controls={`${cat.toLowerCase().replace(' ', '-')}-stories`}
              >
                {cat}
              </Button>
            ))}
          </div>

          {/* Story Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8" id={`${selectedCategory.toLowerCase().replace(' ', '-')}-stories`} role="tabpanel">
            {visibleStories.map((story, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                itemScope
                itemType="https://schema.org/Person"
              >
                <div className="relative p-[2px] rounded-lg bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 animate-gradient-border">
                  <Card className="flex flex-col justify-between h-full shadow-lg hover:shadow-xl transition-all rounded-lg overflow-hidden border-0">
                    <CardHeader className="flex flex-col items-center text-center p-6">
                      <Avatar className="h-24 w-24 mb-4 border-4 border-blue-500 dark:border-blue-400">
                        <AvatarImage src={story.avatar} alt={`${story.name}, ${story.role}`} />
                        <AvatarFallback className="text-xl font-semibold">
                          {story.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="space-y-1">
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white" itemProp="name">{story.name}</h2>
                        <p className="text-md text-blue-600 dark:text-blue-400" itemProp="jobTitle">{story.role}</p>
                      </div>
                    </CardHeader>
                    <CardContent className="p-6 pt-0">
                      <blockquote className="text-gray-700 dark:text-gray-300 leading-relaxed" itemProp="description">
                        "{story.story}"
                      </blockquote>
                    </CardContent>
                  </Card>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Load More */}
          {visibleCount < filteredStories.length && (
            <div className="text-center mt-10">
              <Button 
                onClick={() => setVisibleCount((prev) => prev + 3)}
                aria-label="Load more success stories"
              >
                Load More
              </Button>
            </div>
          )}
        </div>
      </section>
    </PublicLayout>
  );
}