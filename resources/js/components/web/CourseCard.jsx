import React from 'react';

export default function CourseCard({ course }) {
  // Generate a random rating of either 4.5 or 5
  const rating = Math.random() > 0.5 ? 5 : 4.5;
  
  // Format course fee to remove .00 if present
  const formatCourseFee = (fee) => {
    if (typeof fee === 'number') {
      return fee % 1 === 0 ? `$${fee}` : `$${fee.toFixed(2)}`;
    }
    if (typeof fee === 'string') {
      return fee.replace(/\.00$/, '');
    }
    return fee;
  };

  return (
    <div className="group relative overflow-hidden rounded-2xl border bg-white shadow-md transition hover:shadow-xl dark:border-gray-700 dark:bg-gray-800">
      <a href="#" className="block">
        <img
          src={course.image}
          alt="Chittagong Computer Technology Institute"
          loading="lazy"
          className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </a>

      <div className="p-5 flex flex-col justify-between">
        <div className="flex-1 space-y-2">
          <a href="#">
            <h6 className="text-xs uppercase tracking-wide text-primary font-semibold">
              {course.category}
            </h6>
            <h3 className="text-lg font-bold text-gray-800 dark:text-white">
              {course.title}
            </h3>
          </a>
          
          {/* Rating display */}
          <div className="flex items-center">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'} dark:text-yellow-500`}
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 22 20"
                >
                  <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z"/>
                </svg>
              ))}
            </div>
            <span className="ml-1 text-sm font-medium text-gray-500 dark:text-gray-400">
              {rating} {rating % 1 === 0 ? '.0' : ''}
            </span>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <div className="flex items-center">
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400 mr-1">Course Fee:</span>
            <span className="text-lg font-bold text-primary dark:text-primary-400">৳ 
              {formatCourseFee(course.course_fee)}
             /-</span>
          </div>
<a
  href={course.url || '#'}
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-white hover:bg-primary/90 h-9 px-4 py-2"
>
            View Details
          </a>
        </div>
      </div>
    </div>
  );
}