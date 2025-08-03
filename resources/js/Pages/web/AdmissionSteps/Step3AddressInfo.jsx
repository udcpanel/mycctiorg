import React from 'react';

export default function Step3AddressInfo({ form, handleChange, errors }) {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="col-span-1">
          <label htmlFor="present_address" className="block text-sm font-medium text-gray-700 mb-2">
            Present Address
          </label>
          <textarea
            id="present_address"
            name="present_address"
            value={form.present_address}
            onChange={handleChange}
            rows="3"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/50 bg-gray-50 text-gray-800 transition duration-200 ease-in-out ${errors.present_address ? 'border-red-500' : 'border-gray-300'}`}
          />
          {errors.present_address && <p className="text-red-600 text-xs mt-1">{errors.present_address}</p>}
        </div>

        <div className="col-span-1">
          <label className="flex items-center justify-between mb-2 text-sm font-medium text-gray-700">
            Permanent Address
            <label className="inline-flex items-center text-sm cursor-pointer">
              <input
                type="checkbox"
                name="same_address"
                checked={form.same_address}
                onChange={handleChange}
                className="form-checkbox h-4 w-4 text-red-600 border-gray-300 rounded focus:ring-red-500 transition duration-150 ease-in-out"
              />
              <span className="ml-2 text-gray-700">Same as Present</span>
            </label>
          </label>
          <textarea
            id="permanent_address"
            name="permanent_address"
            value={form.permanent_address}
            onChange={handleChange}
            rows="3"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/50 bg-gray-50 text-gray-800 transition duration-200 ease-in-out ${errors.permanent_address ? 'border-red-500' : 'border-gray-300'}`}
          />
          {errors.permanent_address && <p className="text-red-600 text-xs mt-1">{errors.permanent_address}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div>
          <label htmlFor="contact_number" className="block text-sm font-medium text-gray-700 mb-2">
            Contact Number
          </label>
          <input
            type="text"
            id="contact_number"
            name="contact_number"
            value={form.contact_number}
            onChange={handleChange}
            maxLength={11}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/50 bg-gray-50 text-gray-800 transition duration-200 ease-in-out ${errors.contact_number ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="01XXXXXXXXX"
          />
          {errors.contact_number && <p className="text-red-600 text-xs mt-1">{errors.contact_number}</p>}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/50 bg-gray-50 text-gray-800 transition duration-200 ease-in-out ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="you@example.com"
          />
          {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email}</p>}
        </div>
      </div>
    </>
  );
}
