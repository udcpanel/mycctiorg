import { Head, useForm } from '@inertiajs/react';
import PublicLayout from '@/layouts/web/PublicLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Phone, Mail, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { useState } from 'react';

export default function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const { data, setData, post, processing, errors, reset } = useForm({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    post(route('contact.send'), {
      onSuccess: () => {
        toast.success('Your message has been sent successfully!');
        setFormSubmitted(true);
        reset();
      },
      onError: (errors) => {
        toast.error('There was an error sending your message.');
        console.error(errors);
      },
    });
  };

  return (
    <PublicLayout>
      {/* SEO Metadata */}
      <Head>
        <title>Contact Us - Chittagong Computer Technology Institute (CCTI)</title>
        <meta name="description" content="Get in touch with Chittagong Computer Technology Institute (CCTI) for course inquiries, admissions, or any questions. Visit us in Sikalbaha, Chattogram or contact via phone/email." />
        <meta name="keywords" content="CCTI contact, Chittagong Computer Technology Institute address, IT institute Bangladesh, computer training contact, CCTI phone number" />
        <meta property="og:title" content="Contact Chittagong Computer Technology Institute" />
        <meta property="og:description" content="Reach out to CCTI for course information, admission queries, or career guidance" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://myccti.org/contact" />
        <link rel="canonical" href="https://myccti.org/contact" />
      </Head>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Hero Section */}
        <section 
          className="relative bg-cover bg-center bg-no-repeat py-24" 
          style={{ backgroundImage: "url('/images/contact_us.png')" }}
          aria-labelledby="contact-heading"
        >
          <div className="container mx-auto px-4 text-center text-white md:px-6">
            <h1 id="contact-heading" className="text-4xl font-bold md:text-5xl">Contact Chittagong Computer Technology Institute</h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg">
              We'd love to hear from you! Reach out to CCTI through the form below or using our contact details.
            </p>
          </div>
        </section>

        {/* Contact Information Section */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="py-16 bg-gray-50"
          aria-label="Contact information"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {/* Address Card */}
              <motion.article
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition duration-300 ease-in-out transform hover:-translate-y-2"
                itemScope
                itemType="https://schema.org/EducationalOrganization"
              >
                <div className="mb-4 rounded-full bg-red-100 p-4" aria-hidden="true">
                  <MapPin className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-gray-800">Address</h3>
                <address className="text-gray-600 not-italic" itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
                  <span itemProp="streetAddress">College Bazar, Sikalbaha, Ward-7</span><br />
                  <span itemProp="addressLocality">Sikalbaha-4371</span>,<br />
                  <span itemProp="addressRegion">Karnaphuli, Chattogram</span>
                </address>
              </motion.article>

              {/* Phone Card */}
              <motion.article
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition duration-300 ease-in-out transform hover:-translate-y-2"
              >
                <div className="mb-4 rounded-full bg-red-100 p-4" aria-hidden="true">
                  <Phone className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-gray-800">Phone</h3>
                <div className="space-y-1">
                  <p className="text-gray-600">
                    <a href="tel:+8801585450114" itemProp="telephone">+880 1585 450114</a>
                  </p>
                  <p className="text-gray-600">
                    <a href="tel:+8801866957267" itemProp="telephone">+880 1866 957267</a>
                  </p>
                </div>
              </motion.article>

              {/* Email Card */}
              <motion.article
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition duration-300 ease-in-out transform hover:-translate-y-2"
              >
                <div className="mb-4 rounded-full bg-red-100 p-4" aria-hidden="true">
                  <Mail className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-gray-800">Email</h3>
                <div className="space-y-1">
                  <p className="text-gray-600">
                    <a href="mailto:ctgcomputer67@gmail.com" itemProp="email">ctgcomputer67@gmail.com</a>
                  </p>
                  <p className="text-gray-600">
                    <a href="mailto:support@myccti.org" itemProp="email">support@myccti.org</a>
                  </p>
                </div>
              </motion.article>
            </div>

            {/* Contact Form and Map Section */}
            <div className="mt-16 grid gap-8 md:grid-cols-2">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <h2 className="mb-4 text-3xl font-bold">Send us a Message</h2>
                {formSubmitted ? (
                  <div className="text-center py-10">
                    <h3 className="text-2xl font-semibold text-green-600 mb-4">Thank You!</h3>
                    <p className="text-gray-700 text-lg">Your message has been successfully sent. We will get back to you shortly.</p>
                    <Button 
                      onClick={() => setFormSubmitted(false)}
                      className="mt-6 bg-red-600 hover:bg-red-700 text-white"
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4" aria-label="Contact form">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input 
                        id="name" 
                        type="text" 
                        placeholder="Your Name" 
                        aria-required="true"
                        required
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                      />
                      {errors.name && <div className="text-red-500 text-sm">{errors.name}</div>}
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input 
                        id="email" 
                        type="email" 
                        placeholder="your.email@example.com" 
                        aria-required="true"
                        required
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                      />
                      {errors.email && <div className="text-red-500 text-sm">{errors.email}</div>}
                    </div>
                    <div>
                      <Label htmlFor="subject">Subject</Label>
                      <Input 
                        id="subject" 
                        type="text" 
                        placeholder="Subject of your message" 
                        aria-required="true"
                        required
                        value={data.subject}
                        onChange={(e) => setData('subject', e.target.value)}
                      />
                      {errors.subject && <div className="text-red-500 text-sm">{errors.subject}</div>}
                    </div>
                    <div>
                      <Label htmlFor="message">Your Message</Label>
                      <Textarea 
                        id="message" 
                        placeholder="Type your message here..." 
                        rows="5" 
                        aria-required="true"
                        required
                        value={data.message}
                        onChange={(e) => setData('message', e.target.value)}
                      />
                      {errors.message && <div className="text-red-500 text-sm">{errors.message}</div>}
                    </div>
                    <Button 
                      type="submit" 
                      className="bg-red-600 hover:bg-red-700 text-white"
                      aria-label="Submit contact form"
                      disabled={processing}
                    >
                      {processing ? 'Sending...' : 'Send Message'}
                    </Button>
                  </form>
                )}
              </motion.div>

              {/* Map Section */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 1.0 }}
              >
                <h2 className="mb-4 text-3xl font-bold">Our Location</h2>
                <div className="h-96 w-full rounded-lg bg-gray-200 dark:bg-gray-700">
                  <iframe
                    title="Chittagong Computer Technology Institute Location Map"
                    src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7382.928840122983!2d91.8660571927242!3d22.29826907917618!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30ad211db47411c5%3A0x4ec66790093e704a!2sChittagong%20computer%20technology%20institute.!5e0!3m2!1sen!2sbd!4v1753979683720!5m2!1sen!2sbd"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    aria-label="Google Maps location of Chittagong Computer Technology Institute"
                  ></iframe>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>
      </motion.div>
    </PublicLayout>
  );
}