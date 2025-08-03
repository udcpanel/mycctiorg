import PublicLayout from '@/layouts/web/PublicLayout';
import { Button } from '@/components/ui/button';
import { Link } from '@inertiajs/react';
import { CheckCircle, Clock, BookOpen, DollarSign, Tag, Percent, ArrowRight, Users, Award, BarChart2 } from 'lucide-react';

const courseCurriculum = {
CCSA101: [
  { 
    title: 'Computer Fundamental', 
    description: 'Introduction to basic computer concepts, including hardware, software, operating systems (Windows/Linux), file management, and essential troubleshooting. Covers the fundamentals of computing for beginners.' 
  },
  { 
    title: 'Microsoft Word', 
    description: 'Hands-on training in Microsoft Word for creating, formatting, and editing professional documents. Topics include tables, templates, mail merge, styles, and collaborative editing.' 
  },
  { 
    title: 'Microsoft Excel', 
    description: 'Comprehensive guide to Excel for data management, formulas, functions (VLOOKUP, IF, SUMIF), charts, pivot tables, and basic data analysis. Ideal for business and personal productivity.' 
  },
  { 
    title: 'Microsoft PowerPoint', 
    description: 'Learn to design engaging presentations with slides, animations, transitions, multimedia integration, and speaker notes. Focus on effective visual storytelling.' 
  },
  { 
    title: 'Bangla & English Typing', 
    description: 'Develop typing proficiency in both Bangla (Bijoy/Unicode) and English. Includes speed and accuracy drills, ergonomic practices, and document formatting.' 
  },
  { 
    title: 'Project Work', 
    description: 'Practical application of course skills through a real-world project (e.g., report in Word, budget in Excel, presentation in PowerPoint). Encourages problem-solving and creativity.' 
  },
  { 
    title: 'Internet & E-mail', 
    description: 'Covers web browsing, search engines, online safety, cloud tools (Google Drive), and email management (Gmail/Outlook). Includes social media and cybersecurity basics.' 
  }
],

POM102: [
  { 
    title: 'Computer Fundamental', 
    description: 'Introduction to core computing concepts including hardware, software, operating systems (Windows), file management, and basic troubleshooting. Builds a foundation for digital literacy.' 
  },
  { 
    title: 'Microsoft Word', 
    description: 'Master document creation with advanced formatting, tables, templates, mail merge, and collaborative editing. Focus on professional report drafting and business correspondence.' 
  },
  { 
    title: 'Microsoft Excel and Advanced Excel', 
    description: 'From basic spreadsheets to advanced data analysis. Covers formulas (SUMIF, INDEX-MATCH), pivot tables, macros, data visualization, and dashboard creation for business intelligence.' 
  },
  { 
    title: 'Microsoft PowerPoint', 
    description: 'Design dynamic presentations with animations, transitions, embedded multimedia, and master slides. Emphasizes storytelling and audience engagement techniques.' 
  },
  { 
    title: 'Adobe Photoshop', 
    description: 'Hands-on training in photo editing, graphic design, and digital artistry. Learn layers, masks, filters, retouching, and design tools for print/web projects.' 
  },
  { 
    title: 'Bangla & English Typing', 
    description: 'Achieve speed and accuracy in both languages using Unicode/Bijoy layouts. Includes timed drills, ergonomic practices, and professional document formatting.' 
  },
  { 
    title: 'Project Work', 
    description: 'Capstone project integrating Word, Excel, PowerPoint, and Photoshop. Examples: business reports, financial models, marketing presentations, or digital portfolios.' 
  },
  { 
    title: 'Internet & Email', 
    description: 'Practical internet navigation, cybersecurity best practices, cloud tools (Google Workspace), and professional email management (Outlook/Gmail). Covers SEO basics and social media for business.' 
  }
],


BGD103: [
  { 
    title: 'Adobe Photoshop', 
    description: '20 Hour' 
  },
  { 
    title: 'Introduction to Interface', 
    description: 'Learn the Photoshop workspace, panels, menus, and customization options for an efficient workflow.' 
  },
  { 
    title: 'Page Setup', 
    description: 'Configure document settings, resolution, color modes (RGB/CMYK), and artboards for print or digital projects.' 
  },
  { 
    title: 'Introduction to Tools and their usage', 
    description: 'Hands-on practice with selection tools, brushes, pen tools, and shortcuts for precise design work.' 
  },
  { 
    title: 'Typography', 
    description: 'Master text manipulation: fonts, kerning, warping, layer styles, and text effects for impactful designs.' 
  },
  { 
    title: 'Adjustment Menu', 
    description: 'Correct and enhance images using levels, curves, hue/saturation, and non-destructive adjustment layers.' 
  },
  { 
    title: 'Filter Menu', 
    description: 'Apply artistic filters (blur, sharpen, distort) and smart filters for advanced visual effects.' 
  },
  { 
    title: 'Clipping path, Complex path & Clipping mask', 
    description: 'Techniques for isolating objects, creating precise cutouts, and masking for compositing.' 
  },
  { 
    title: 'Colour correction and Retouching', 
    description: 'Professional methods to fix exposure, remove blemishes, and enhance portraits/product images.' 
  },
  { 
    title: 'Photo Manipulation', 
    description: 'Combine images, create surreal art, and apply lighting/shadow effects for realistic composites.' 
  },
  { 
    title: 'Use Developer tab Bangla Typing and Speed', 
    description: 'Practice Bangla typography in Photoshop using Unicode/Bijoy, focusing on design-friendly text layouts.' 
  },
  { 
    title: 'Testing', 
    description: 'Skill assessment through practical assignments (e.g., retouching, poster design).' 
  },
  { 
    title: 'Adobe Illustrator', 
    description: '25 Hour' 
  },
  { 
    title: 'Introduction to Interface', 
    description: 'Navigate Illustrator’s workspace, toolbars, and artboards for vector-based design.' 
  },
  { 
    title: 'Page Setup', 
    description: 'Configure documents for print/digital outputs, including bleed and grid alignment.' 
  },
  { 
    title: 'Introduction to Tools and their usage', 
    description: 'Master the Pen Tool, Shape Builder, Pathfinder, and other vector tools.' 
  },
  { 
    title: 'Filter Menu', 
    description: 'Apply vector filters and effects (e.g., distortions, textures) to enhance designs.' 
  },
  { 
    title: 'Effects Menu', 
    description: 'Use 3D effects, stylization, and SVG filters to create dynamic visuals.' 
  },
  { 
    title: 'Poster Design', 
    description: 'Create eye-catching posters with typography, gradients, and vector illustrations.' 
  },
  { 
    title: 'Calendar Design', 
    description: 'Design functional calendars with custom themes, grids, and decorative elements.' 
  },
  { 
    title: 'Business Card Design', 
    description: 'Professional card layouts, typography hierarchy, and print-ready file preparation.' 
  },
  { 
    title: 'Brochure Classification & Design', 
    description: 'Foldable layouts, information architecture, and visual branding for marketing materials.' 
  },
  { 
    title: 'Banner Design', 
    description: 'Design web/social media banners with vector graphics and export optimization.' 
  }
],


AVE104: [
  { 
    title: 'Introduction About Premiere Pro', 
    description: 'Overview of Adobe Premiere Pro as a professional video editing software, its applications in film, TV, and digital content creation.' 
  },
  { 
    title: 'How to install Premiere Pro', 
    description: 'Step-by-step guide to downloading and installing Premiere Pro, including system requirements and license activation.' 
  },
  { 
    title: 'Premiere Pro Interface', 
    description: 'Detailed exploration of the workspace, panels (Project, Timeline, Source Monitor), and customizable layouts for efficient editing.' 
  },
  { 
    title: 'Project setup', 
    description: 'Creating and managing projects, setting preferences, and organizing media assets for streamlined workflows.' 
  },
  { 
    title: 'Sequence setup', 
    description: 'Configuring sequence settings (resolution, frame rate, aspect ratio) to match project requirements.' 
  },
  { 
    title: 'Introduction to tool and their usage', 
    description: 'Hands-on training with essential tools (Razor, Selection, Pen Tool) for cutting, trimming, and arranging clips.' 
  },
  { 
    title: 'Adjustment Layer', 
    description: 'Using adjustment layers to apply effects across multiple clips non-destructively for consistent styling.' 
  },
  { 
    title: 'Video Effect', 
    description: 'Applying and customizing effects (transitions, blurs, distortions) to enhance visual storytelling.' 
  },
  { 
    title: 'Sound & Audio Editing', 
    description: 'Audio level adjustment, noise reduction, keyframing, and syncing audio with video for professional results.' 
  },
  { 
    title: 'Color Correction', 
    description: 'Techniques for balancing exposure, white balance, and using Lumetri Color for cinematic grading.' 
  },
  { 
    title: 'Slideshow And Presentation', 
    description: 'Creating dynamic slideshows with images, text animations, and music for corporate or personal projects.' 
  },
  { 
    title: 'News Editing', 
    description: 'Fast-paced editing techniques for news segments, including lower thirds, jump cuts, and B-roll integration.' 
  },
  { 
    title: 'Documentary Editing', 
    description: 'Long-form narrative structuring, interview editing, and archival footage integration for compelling documentaries.' 
  },
  { 
    title: 'Green Screen Visual Effect', 
    description: 'Chroma keying (green screen removal), spill suppression, and background replacement for professional VFX.' 
  }
],





DOGD105: [
  { 
    title: 'Computer Fundamental', 
    description: 'Introduction to computer hardware, software, operating systems, and basic troubleshooting techniques for beginners.' 
  },
  { 
    title: 'Microsoft Word', 
    description: 'Comprehensive training in document creation, formatting, tables, templates, and mail merge for professional reports and correspondence.' 
  },
  { 
    title: 'Microsoft Excel and Advanced Excel', 
    description: 'From basic spreadsheets to advanced data analysis with formulas (VLOOKUP, INDEX-MATCH), pivot tables, charts, and macros for business applications.' 
  },
  { 
    title: 'Microsoft PowerPoint', 
    description: 'Designing dynamic presentations with animations, transitions, multimedia integration, and effective storytelling techniques.' 
  },
  { 
    title: 'Bangla & English Typing', 
    description: 'Develop typing proficiency in both languages using Unicode/Bijoy layouts, focusing on speed, accuracy, and document formatting.' 
  },
  { 
    title: 'Project Work', 
    description: 'Practical application of learned skills through a capstone project (e.g., business report in Word, financial model in Excel, or marketing presentation).' 
  },
  { 
    title: 'Internet & Email', 
    description: 'Web browsing, cybersecurity, cloud tools (Google Drive), and professional email management (Gmail/Outlook) for workplace efficiency.' 
  },
  { 
    title: 'Graphic Design', 
    description: '20 Hour' 
  },
  { 
    title: 'Adobe Photoshop', 
    description: '12 Hour' 
  },
  { 
    title: 'Introduction to Interface', 
    description: 'Navigating Photoshop’s workspace, panels, and tools for efficient design workflows.' 
  },
  { 
    title: 'Page Setup', 
    description: 'Configuring document settings (resolution, color modes) for print or digital outputs.' 
  },
  { 
    title: 'Introduction to Tools and their usage', 
    description: 'Mastering selection tools, brushes, and the Pen Tool for precise image manipulation.' 
  },
  { 
    title: 'Typography', 
    description: 'Working with text layers, fonts, and effects to create visually appealing typographic designs.' 
  },
  { 
    title: 'Adjustment Menu', 
    description: 'Color correction and enhancement techniques using Levels, Curves, and Hue/Saturation adjustments.' 
  },
  { 
    title: 'Filter Menu', 
    description: 'Applying artistic and corrective filters for creative effects and image improvements.' 
  },
  { 
    title: 'Clipping path, Complex path & Clipping mask', 
    description: 'Techniques for isolating objects, creating precise cutouts, and non-destructive editing with masks.' 
  },
  { 
    title: 'Color correction and Retouching', 
    description: 'Professional methods for fixing exposure, removing blemishes, and enhancing portrait/product images.' 
  },
  { 
    title: 'Adobe Illustrator', 
    description: '08 Hour' 
  },
  { 
    title: 'Introduction to Interface', 
    description: 'Exploring Illustrator’s workspace, tools, and panels for vector-based design projects.' 
  },
  { 
    title: 'Page Setup', 
    description: 'Setting up artboards and documents for various design outputs (print, web, mobile).' 
  },
  { 
    title: 'Introduction to Tools and their usage', 
    description: 'Mastering the Pen Tool, Shape Builder, and Pathfinder for creating precise vector graphics.' 
  },
  { 
    title: 'Typography', 
    description: 'Working with text in Illustrator, including font manipulation, text on paths, and creative typography.' 
  },
  { 
    title: 'Filter Menu', 
    description: 'Applying vector filters and effects to enhance and stylize graphic elements.' 
  },
  { 
    title: 'Effects Menu', 
    description: 'Using 3D effects, distortions, and stylizations to create dynamic vector artwork.' 
  },
  { 
    title: 'Poster Design', 
    description: 'Creating eye-catching posters with vector graphics, typography, and layout principles.' 
  },
  { 
    title: 'Logo Design', 
    description: 'Principles of effective logo design, including branding, simplicity, and scalability for various applications.' 
  }
],



PWDD106: [
  { 
    title: '<== Web Design ==>', 
    description: '30 Hour' 
  },
  { 
    title: 'HTML, HTML 5', 
    description: 'Master the structure of web pages with HTML5, covering semantic elements, forms, multimedia integration, and accessibility best practices.' 
  },
  { 
    title: 'CSS, CSS 3', 
    description: 'Style websites with CSS3, including Flexbox, Grid, animations, transitions, and responsive design techniques.' 
  },
  { 
    title: 'Java Script', 
    description: 'Introduction to JavaScript programming for interactive web elements, DOM manipulation, and basic functionality.' 
  },
  { 
    title: 'J Query', 
    description: 'Learn jQuery library for simplified DOM manipulation, event handling, and AJAX implementation.' 
  },
  { 
    title: 'DREAMWEAVER/Notepad++', 
    description: 'Hands-on practice with professional code editors for efficient web development workflows.' 
  },
  { 
    title: 'Responsive Web Site', 
    description: 'Techniques for creating websites that adapt seamlessly to all devices using media queries and mobile-first approaches.' 
  },
  { 
    title: 'Minimum 2 Project', 
    description: 'Practical application of web design skills through complete website projects with real-world requirements.' 
  },
  { 
    title: 'Outsourcing Class', 
    description: 'Guidance on freelancing platforms, client communication, and managing web design projects for global clients.' 
  },
  { 
    title: 'Create online Account', 
    description: 'Set up professional profiles on platforms like GitHub, Behance, and freelancing marketplaces (Upwork, Fiverr).' 
  },
  { 
    title: '<== Web Development ==>', 
    description: '20 Hour' 
  },
  { 
    title: 'PHP', 
    description: 'Server-side scripting with PHP, covering variables, functions, forms handling, and object-oriented programming basics.' 
  },
  { 
    title: 'My SQl', 
    description: 'Database design and management with MySQL, including queries, joins, and data relationships.' 
  },
  { 
    title: 'Xampp, Wamp', 
    description: 'Installation and configuration of local development environments for testing PHP/MySQL applications.' 
  },
  { 
    title: 'Work at local server & online server', 
    description: 'Deployment techniques for moving projects from localhost to live servers via FTP/cPanel.' 
  },
  { 
    title: 'Minimum 2 Project', 
    description: 'Build dynamic web applications (e.g., content management system, e-commerce prototype) with PHP/MySQL.' 
  },
  { 
    title: 'Basic Wordpress', 
    description: 'Introduction to WordPress CMS, including theme customization, plugin management, and content publishing.' 
  },
  { 
    title: 'Outsourcing Class', 
    description: 'Strategies for finding and managing backend development projects in the freelance market.' 
  },
  { 
    title: 'Create online Account', 
    description: 'Set up professional hosting accounts and domain management for web development services.' 
  }
],


PDM107: [
  { 
    title: 'Digital Marketing Introduction', 
    description: 'Comprehensive overview of digital marketing ecosystem, key channels, and how businesses leverage digital platforms for growth in the modern marketplace.' 
  },
  { 
    title: 'Digital Marketing vs Traditional Marketing', 
    description: 'Comparative analysis of digital and traditional marketing methods, cost-benefit evaluation, and when to use each approach for maximum ROI.' 
  },
  { 
    title: 'Keyword Research', 
    description: 'Master keyword discovery tools (Google Keyword Planner, SEMrush), search intent analysis, and strategic keyword selection for SEO and PPC campaigns.' 
  },
  { 
    title: 'Content Writing Using AI', 
    description: 'Leveraging AI tools (ChatGPT, Jasper) for content creation while maintaining quality, SEO optimization, and human touch in marketing copy.' 
  },
  { 
    title: 'Website Planning Process', 
    description: 'Strategic website development framework including UX principles, conversion funnel design, and technical SEO foundations for marketing-optimized sites.' 
  },
  { 
    title: 'Search Engine Optimization', 
    description: 'Comprehensive SEO training covering on-page optimization, technical SEO, backlink strategies, and local SEO techniques for higher search rankings.' 
  },
  { 
    title: 'Social Media Marketing', 
    description: 'Platform-specific strategies for Facebook, Instagram, LinkedIn and TikTok including content calendars, paid advertising, and community engagement tactics.' 
  },
  { 
    title: 'Email Marketing', 
    description: 'Building effective email campaigns, list segmentation, automation workflows, and performance analysis using tools like Mailchimp and HubSpot.' 
  }
],


};

export default function CourseDetails({ course }) {
  const curriculum = courseCurriculum[course.course_id] || [];
  return (
    <PublicLayout>
      {/* Hero Section - Modern Glass Morphism Design */}
      <section className="relative bg-gradient-to-br from-indigo-900 via-purple-900 to-blue-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
        <div className="container mx-auto px-4 md:px-6 py-24 md:py-32 relative z-10">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
                <span className="text-sm font-medium">Featured Course</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100">
                {course.title}
              </h1>
              <p className="text-lg md:text-xl text-blue-100 max-w-2xl">
                {course.description}
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link href="/admission">
                  <Button className="group relative overflow-hidden bg-white text-blue-900 hover:bg-blue-50 px-8 py-4 text-lg font-medium rounded-xl transition-all duration-300">
                    <span className="relative z-10 flex items-center gap-2">
                      Enroll Now <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <span className="absolute inset-0 bg-gradient-to-r from-blue-100 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  </Button>
                </Link>
                <Link href="#course-curriculum">
                  <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 hover:text-white px-8 py-4 text-lg font-medium rounded-xl backdrop-blur-sm transition-all duration-300">
                    Explore Curriculum
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              {course.image && (
                <div className="relative group">
                  <div className="absolute -inset-2 bg-gradient-to-r from-blue-400 to-purple-600 rounded-2xl blur-md opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <img
                    src={course.image}
                    alt={course.title}
                    className="relative rounded-xl shadow-2xl w-full max-w-lg mx-auto object-cover border-4 border-white/10 group-hover:border-white/20 transition-all duration-300"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-white dark:from-gray-800 dark:to-gray-900 p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/50 rounded-xl flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Hands-on Projects</h3>
              <p className="text-gray-600 dark:text-gray-400">Build real-world applications with guided projects and expert feedback.</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-white dark:from-gray-800 dark:to-gray-900 p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="w-14 h-14 bg-purple-100 dark:bg-purple-900/50 rounded-xl flex items-center justify-center mb-6">
                <Award className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Industry Certification</h3>
              <p className="text-gray-600 dark:text-gray-400">Earn a certificate recognized by top companies in the field.</p>
            </div>
            <div className="bg-gradient-to-br from-indigo-50 to-white dark:from-gray-800 dark:to-gray-900 p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="w-14 h-14 bg-indigo-100 dark:bg-indigo-900/50 rounded-xl flex items-center justify-center mb-6">
                <BarChart2 className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Career Growth</h3>
              <p className="text-gray-600 dark:text-gray-400">Boost your career with in-demand skills and portfolio projects.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Course Content Section */}
      <section id="course-curriculum" className="py-16 bg-gray-50 dark:bg-gray-950">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">What You'll Learn</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Master the skills that will transform your career with our comprehensive curriculum.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm p-1 max-w-4xl mx-auto">
            <div className="p-8">
              <ul className="space-y-4">
                {curriculum.map((item, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900 dark:text-white">{item.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400 mt-1">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Course Details Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              <div className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 rounded-2xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                  Course Overview
                </h2>
                <div className="prose prose-lg dark:prose-invert max-w-none">
                  <p>
                    {course.description}
                  </p>
                  <p className="mt-4">
                    This comprehensive course is designed to take you from beginner to advanced level, with hands-on projects and real-world applications. You'll gain practical experience that you can immediately apply in your work or personal projects.
                  </p>
                </div>
              </div>

              {/* Curriculum Section */}
              <div className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 rounded-2xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Curriculum Breakdown</h3>
                <div className="space-y-6">
                  {['Introduction', 'Fundamentals', 'Advanced Concepts', 'Capstone Project'].map((module, index) => (
                    <div key={index} className="group">
                      <div className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-xl cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-medium">
                            {index + 1}
                          </div>
                          <h4 className="font-medium text-gray-900 dark:text-white">{module}</h4>
                        </div>
                        <div className="text-gray-500 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                          <ArrowRight className="w-5 h-5" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden sticky top-8">
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Course Details</h3>
                  <div className="space-y-5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                        <Tag className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Category</p>
                        <p className="font-medium text-gray-900 dark:text-white">{course.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0">
                        <Clock className="w-5 h-5 text-green-600 dark:text-green-400" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Duration</p>
                        <p className="font-medium text-gray-900 dark:text-white">{course.duration}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center flex-shrink-0">
                        <BookOpen className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Lessons</p>
                        <p className="font-medium text-gray-900 dark:text-white">{course.lessons}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center flex-shrink-0">
                        <DollarSign className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Price</p>
                        <p className="font-bold text-2xl text-gray-900 dark:text-white">{course.course_fee}</p>
                        {course.discount > 0 && (
                          <p className="text-sm text-green-600 dark:text-green-400">
                            After {course.discount}% discount.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-800">
                    <Link href="/admission">
                      <Button className="w-full group relative overflow-hidden bg-gradient-to-r from-red-600 to-red-600 hover:from-red-700 hover:to-red-700 text-white py-4 text-lg font-medium rounded-xl shadow-lg transition-all duration-300">
                        <span className="relative z-10">Admission Now</span>
                        <span className="absolute inset-0 bg-gradient-to-r from-red-700 to-red-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-950">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">What Our Students Say</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Hear from students who transformed their careers with this course.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold">
                  MA
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">Md Alauddin</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Merchant Mariner, Nathalin shipping company Singapore</p>
                </div>
              </div>
              <p className="text-gray-700 dark:text-gray-300">
                "The practical computer training helped me manage ship systems efficiently. The instructors were knowledgeable and supportive throughout my learning journey. Highly recommended!"
              </p>
            </div>
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center text-white font-bold">
                  SU
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">Sabuj Uddin Yapatihar</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Assistant Manager (Doctor\'s Avocation Lounge), Chittagong Medical College Hospital.</p>
                </div>
              </div>
              <p className="text-gray-700 dark:text-gray-300">
                "The office management training transformed my organizational skills. I now handle hospital administration with much more confidence and efficiency."
              </p>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}