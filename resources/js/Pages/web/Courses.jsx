import PublicLayout from '@/layouts/web/PublicLayout';
import CourseCard from '@/components/web/CourseCard';

export default function Courses({ courses }) {
  return (
    <PublicLayout>
      <div className="container mx-auto px-4 py-16 md:px-6 lg:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <span className="mb-3 inline-block rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600">
            Expand Your Knowledge
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Master In-Demand Skills
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-gray-600">
            Accelerate your career with our industry-relevant courses, designed by experts to bridge the gap between learning and real-world application.
          </p>
        </div>

        <div className="mt-16">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course, index) => (
              <CourseCard 
                key={index} 
                course={course}
                className="transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
              />
            ))}
          </div>
        </div>

        <div className="mt-20 text-center">
          <h3 className="text-xl font-semibold text-gray-900">Need guidance choosing the right course?</h3>
          <p className="mt-2 text-gray-600">Our advisors are here to help you make the best decision for your career.</p>
          <button className="mt-6 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
            Talk to an Advisor
          </button>
        </div>
      </div>
    </PublicLayout>
  );
}