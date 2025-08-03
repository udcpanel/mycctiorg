import React from 'react';

export default function Step6ReviewPayment({ form, handleChange, errors, photoPreview, paymentAccounts }) {
  return (
    
    <div className="min-h-screen p-4 md:p-8 font-sans">
      {/* Header with gradient */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-8">
        <div className="mb-6 md:mb-0">
          <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-red-700 mb-2">
            Admission Review
          </h1>
          <p className="text-sm text-gray-500 font-medium">
            Verify your details before final submission
          </p>
        </div>
        
        {photoPreview && (
          <div className="relative group">
            <div className="w-28 h-36 md:w-32 md:h-40 rounded-xl overflow-hidden shadow-lg transform group-hover:scale-105 transition-transform duration-300 border-4 border-white ring-2 ring-red-200">
              <img
                src={photoPreview}
                alt="Applicant Photo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />
          </div>
        )}
      </div>

      {/* Grid Info with card hover effects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Personal Information */}
        <Section title="Personal Information" icon="👤">
          <InfoLine label="Name" value={form.name} />
          <InfoLine label="Father's Name" value={form.father_name} />
          <InfoLine label="Mother's Name" value={form.mother_name} />
          <InfoLine label="Date of Birth" value={form.date_of_birth} />
          <InfoLine label="Gender" value={form.gender} />
          <InfoLine label="Age" value={form.age} />
          <InfoLine label="Nationality" value={form.nationality} />
          <InfoLine label="Religion" value={form.religion} />
        </Section>

        {/* Course Details */}
        <Section title="Course & Contact" icon="🎓">
          <InfoLine label="Course" value={form.course_title} />
          <InfoLine label="Batch" value={form.batch} />
          <InfoLine label="Preferred Time" value={form.preferred_batch_time} />
          <InfoLine label="Contact Number" value={form.contact_number} />
          <InfoLine label="Email" value={form.email} />
          <InfoLine label="Occupation" value={form.occupation} />
          <InfoLine label="Educational Qualification" value={form.educational_qualification} />
        </Section>

        {/* Address Details */}
        <Section title="Address & Referral" icon="🏠">
          <InfoLine label="Present Address" value={form.present_address} />
          <InfoLine label="Permanent Address" value={form.permanent_address} />
          <InfoLine label="Referred By" value={form.referred_by} />
        </Section>

        {/* Identity Information */}
        <Section title="ID Information" icon="🆔">
          <InfoLine label="ID Type" value={form.nid_type} />
          <InfoLine label="ID Number" value={form.nid_or_birth_or_passport} />
        </Section>
      </div>

      {/* Modern Confirmation Card */}
      <div className="mt-10 p-6 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0 mt-1">
            <div className="flex items-center justify-center h-6 w-6 rounded-full bg-red-100">
              <input
                id="data-confirmation"
                name="data_confirmation"
                type="checkbox"
                checked={form.data_confirmation || false}
                onChange={handleChange}
                className="h-4 w-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
              />
            </div>
          </div>
          <div className="flex-1">
            <label htmlFor="data-confirmation" className="block text-lg font-semibold text-gray-800">
              Declaration Statement
            </label>
            <div className="mt-2 text-gray-600 space-y-2">
              <p className="flex items-start">
                <span className="mr-2 text-red-500">•</span>
                I certify that all information provided is accurate and complete
              </p>
              <p className="flex items-start">
                <span className="mr-2 text-red-500">•</span>
                I understand that false information may lead to admission cancellation
              </p>
              <p className="flex items-start">
                <span className="mr-2 text-red-500">•</span>
                I agree to the institution's terms and conditions
              </p>
            </div>
          </div>
        </div>
        
        {errors.data_confirmation && (
          <div className="mt-3 flex items-center text-sm text-red-600">
            <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {errors.data_confirmation}
          </div>
        )}
      </div>
    </div>
  );
}

// Enhanced Section Component
function Section({ title, icon, children }) {
  return (
    <div className="relative bg-white p-6 rounded-xl shadow-xs border border-gray-100 hover:shadow-sm transition-all duration-300 hover:-translate-y-1 group">
      <div className="absolute -top-3 -left-3 h-8 w-8 flex items-center justify-center rounded-full bg-red-100 text-red-600 text-sm font-bold shadow-sm">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
        {title}
        <span className="ml-2 h-1 w-8 bg-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
      </h3>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

// Enhanced InfoLine Component
function InfoLine({ label, value }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-baseline">
      <span className="text-sm font-medium text-gray-500 sm:w-1/3">{label}</span>
      <span className="mt-1 sm:mt-0 text-sm font-semibold text-gray-800 sm:w-2/3 break-words">
        {value || <span className="text-gray-400">Not provided</span>}
      </span>
    </div>
  );
}