import React from 'react';

export default function Step4EducationID({ form, handleChange, errors }) {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="educational_qualification" className="block text-sm font-medium text-gray-700 mb-2">
            Educational Qualification
          </label>
          <select
            name="educational_qualification"
            id="educational_qualification"
            value={form.educational_qualification}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/50 bg-gray-50 text-gray-800 transition duration-200 ease-in-out ${errors.educational_qualification ? 'border-red-500' : 'border-gray-300'}`}
          >
            <option value="">-- Select Qualification --</option>
            {['PSC', 'JSC', 'SSC', 'HSC', 'Honors', 'Degree', 'Masters', 'Others'].map((qual) => (
              <option key={qual} value={qual}>{qual}</option>
            ))}
          </select>
          {errors.educational_qualification && <p className="text-red-600 text-xs mt-1">{errors.educational_qualification}</p>}
        </div>

        <div>
          <label htmlFor="occupation" className="block text-sm font-medium text-gray-700 mb-2">
            Occupation
          </label>
          <input
            type="text"
            id="occupation"
            name="occupation"
            value={form.occupation}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/50 bg-gray-50 text-gray-800 transition duration-200 ease-in-out ${errors.occupation ? 'border-red-500' : 'border-gray-300'}`}
          />
          {errors.occupation && <p className="text-red-600 text-xs mt-1">{errors.occupation}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div>
          <label htmlFor="religion" className="block text-sm font-medium text-gray-700 mb-2">
            Religion
          </label>
          <select
            name="religion"
            id="religion"
            value={form.religion}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/50 bg-gray-50 text-gray-800 transition duration-200 ease-in-out ${errors.religion ? 'border-red-500' : 'border-gray-300'}`}
          >
            <option value="">-- Select Religion --</option>
            {['Islam', 'Hinduism', 'Christianity', 'Buddhism', 'Others'].map((rel) => (
              <option key={rel} value={rel}>{rel}</option>
            ))}
          </select>
          {errors.religion && <p className="text-red-600 text-xs mt-1">{errors.religion}</p>}
        </div>

        <div>
          <label htmlFor="nid_type" className="block text-sm font-medium text-gray-700 mb-2">
            ID Type
          </label>
          <select
            name="nid_type"
            id="nid_type"
            value={form.nid_type}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/50 bg-gray-50 text-gray-800 transition duration-200 ease-in-out ${errors.nid_type ? 'border-red-500' : 'border-gray-300'}`}
          >
            <option value="">-- Select ID Type --</option>
            {['NID', 'Birth Certificate', 'Passport'].map((id) => (
              <option key={id} value={id}>{id}</option>
            ))}
          </select>
          {errors.nid_type && <p className="text-red-600 text-xs mt-1">{errors.nid_type}</p>}
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="nid_or_birth_or_passport" className="block text-sm font-medium text-gray-700 mb-2">
          ID Number (NID / Birth Certificate / Passport)
        </label>
        <input
          type="text"
          id="nid_or_birth_or_passport"
          name="nid_or_birth_or_passport"
          value={form.nid_or_birth_or_passport}
          onChange={handleChange}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/50 bg-gray-50 text-gray-800 transition duration-200 ease-in-out ${errors.nid_or_birth_or_passport ? 'border-red-500' : 'border-gray-300'}`}
        />
        {errors.nid_or_birth_or_passport && <p className="text-red-600 text-xs mt-1">{errors.nid_or_birth_or_passport}</p>}
      </div>
    </>
  );
}
