import { PageProps } from '@/types';
import { Mail, Phone, MapPin, BookOpen, Users, GraduationCap, Calendar, User } from 'lucide-react';
import { Link } from '@inertiajs/react';

export default function StudentProfile({ studentProfile }: PageProps<{ studentProfile: any }>) {
    const coverPhotoUrl = 'https://www.citystgeorges.ac.uk/__data/assets/image/0003/560145/varieties/breakpoint-max.jpg'; // More relevant placeholder
    
    // Calculate age from date of birth if available
    const age = studentProfile.dob ? new Date().getFullYear() - new Date(studentProfile.dob).getFullYear() : null;

    return (
        <div className="w-full overflow-hidden rounded-3xl bg-white shadow-xl transition-all duration-300 dark:bg-gray-800">
            {/* Cover Photo with Gradient Overlay */}
            <div 
                className="relative h-56 w-full bg-cover bg-center" 
                style={{ backgroundImage: `url(${coverPhotoUrl})` }}
            >
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900/80"></div>
                
                {/* Back button or other header elements could go here */}
            </div>

            {/* Profile Header */}
            <div className="relative -mt-20 px-6">
                <div className="flex flex-col items-center">
                    <div className="relative">
                        <img 
                            src={studentProfile.photo_url} 
                            alt={studentProfile.name} 
                            className="h-40 w-40 rounded-full border-[5px] border-white object-cover shadow-2xl dark:border-gray-800"
                        />
                        {/* Online status indicator */}
                        <div className="absolute bottom-3 right-3 h-4 w-4 rounded-full border-2 border-white bg-green-500 dark:border-gray-800"></div>
                    </div>
                    
                    <div className="mt-4 text-center">
                        <h2 className="text-3xl font-bold text-gray-800 dark:text-white">{studentProfile.name}</h2>
                        <div className="mt-1 flex items-center justify-center space-x-2">
                            <GraduationCap className="h-5 w-5 text-gray-500 dark:text-gray-400" />
                            <p className="text-lg text-gray-600 dark:text-gray-300">{studentProfile.course_title}</p>
                        </div>
                        <div className="mt-2 flex justify-center space-x-3">
                            <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800 dark:bg-blue-900/30 dark:text-blue-200">
                                Batch: {studentProfile.batch}
                            </span>
                            {age && (
                                <span className="rounded-full bg-purple-100 px-3 py-1 text-sm font-medium text-purple-800 dark:bg-purple-900/30 dark:text-purple-200">
                                    {age} years
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Details Section */}
            <div className="mt-8 space-y-6 p-6">
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {/* Contact Info Card */}
                    <div className="rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 p-5 shadow-sm dark:from-blue-900/20 dark:to-blue-900/30">
                        <h3 className="mb-4 flex items-center text-lg font-semibold text-blue-800 dark:text-blue-200">
                            <User className="mr-2 h-5 w-5" />
                            Contact Information
                        </h3>
                        <div className="space-y-4">
                            <div className="flex items-start">
                                <Mail className="mt-1 mr-3 h-5 w-5 text-blue-600 dark:text-blue-400" />
                                <div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                                    <a 
                                        href={`mailto:${studentProfile.email}`} 
                                        className="font-medium text-gray-700 hover:text-blue-600 dark:text-gray-200 dark:hover:text-blue-400"
                                    >
                                        {studentProfile.email}
                                    </a>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <Phone className="mt-1 mr-3 h-5 w-5 text-blue-600 dark:text-blue-400" />
                                <div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Phone</p>
                                    <a 
                                        href={`tel:${studentProfile.contact_number}`} 
                                        className="font-medium text-gray-700 hover:text-blue-600 dark:text-gray-200 dark:hover:text-blue-400"
                                    >
                                        {studentProfile.contact_number}
                                    </a>
                                </div>
                            </div>
                            {studentProfile.dob && (
                                <div className="flex items-start">
                                    <Calendar className="mt-1 mr-3 h-5 w-5 text-blue-600 dark:text-blue-400" />
                                    <div>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Date of Birth</p>
                                        <p className="font-medium text-gray-700 dark:text-gray-200">
                                            {new Date(studentProfile.dob).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric'
                                            })}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Academic Info Card */}
                    <div className="rounded-xl bg-gradient-to-br from-purple-50 to-purple-100 p-5 shadow-sm dark:from-purple-900/20 dark:to-purple-900/30">
                        <h3 className="mb-4 flex items-center text-lg font-semibold text-purple-800 dark:text-purple-200">
                            <GraduationCap className="mr-2 h-5 w-5" />
                            Academic Information
                        </h3>
                        <div className="space-y-4">
                            <div className="flex items-start">
                                <BookOpen className="mt-1 mr-3 h-5 w-5 text-purple-600 dark:text-purple-400" />
                                <div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Program</p>
                                    <p className="font-medium text-gray-700 dark:text-gray-200">{studentProfile.course_title}</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <Users className="mt-1 mr-3 h-5 w-5 text-purple-600 dark:text-purple-400" />
                                <div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Batch</p>
                                    <p className="font-medium text-gray-700 dark:text-gray-200">{studentProfile.batch}</p>
                                </div>
                            </div>
                            {studentProfile.enrollment_date && (
                                <div className="flex items-start">
                                    <Calendar className="mt-1 mr-3 h-5 w-5 text-purple-600 dark:text-purple-400" />
                                    <div>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Enrollment Date</p>
                                        <p className="font-medium text-gray-700 dark:text-gray-200">
                                            {new Date(studentProfile.enrollment_date).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric'
                                            })}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Address Card */}
                <div className="rounded-xl bg-gradient-to-br from-green-50 to-green-100 p-5 shadow-sm dark:from-green-900/20 dark:to-green-900/30">
                    <h3 className="mb-4 flex items-center text-lg font-semibold text-green-800 dark:text-green-200">
                        <MapPin className="mr-2 h-5 w-5" />
                        Address
                    </h3>
                    <div className="flex items-start">
                        <MapPin className="mt-1 mr-3 h-5 w-5 text-green-600 dark:text-green-400" />
                        <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Current Address</p>
                            <p className="font-medium text-gray-700 dark:text-gray-200">{studentProfile.present_address}</p>
                            {studentProfile.permanent_address && studentProfile.permanent_address !== studentProfile.present_address && (
                                <>
                                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Permanent Address</p>
                                    <p className="font-medium text-gray-700 dark:text-gray-200">{studentProfile.permanent_address}</p>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* Additional sections like skills, bio, etc. can be added here */}
                {studentProfile.bio && (
                    <div className="rounded-xl bg-gradient-to-br from-amber-50 to-amber-100 p-5 shadow-sm dark:from-amber-900/20 dark:to-amber-900/30">
                        <h3 className="mb-4 flex items-center text-lg font-semibold text-amber-800 dark:text-amber-200">
                            <User className="mr-2 h-5 w-5" />
                            About
                        </h3>
                        <p className="text-gray-700 dark:text-gray-300">{studentProfile.bio}</p>
                    </div>
                )}
            </div>
            <div className="border-t border-gray-200 bg-gray-50 px-6 py-4 dark:border-gray-700 dark:bg-gray-800">
                <div className="flex justify-end space-x-2">
                    <Link
                        href={route('settings.my-exam.index')}
                        className="inline-flex items-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                    >
                        My Exam
                    </Link>
                    <Link
                        href={route('commission.profile.show')}
                        className="inline-flex items-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                    >
                        Student Panel
                    </Link>
                </div>
            </div>
        </div>
    );
}