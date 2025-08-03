import React from 'react';

export default function Step5ReferralPhoto({ form, handleChange, errors, referrerDetails }) {
  const idTyped = form.referred_by.trim();
  const isFullId = idTyped.length === 6;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label htmlFor="referred_by" className="block text-sm font-medium text-gray-700 mb-2">
          Referred By (Student ID)
        </label>
        <input
          type="text"
          id="referred_by"
          name="referred_by"
          value={form.referred_by}
          onChange={handleChange}
          maxLength={6}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/50 bg-gray-50 text-gray-800 transition duration-200 ease-in-out ${
            isFullId && referrerDetails === null ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="6-digit Student ID"
        />

        {errors.referred_by && <p className="text-red-600 text-xs mt-1">{errors.referred_by}</p>}

        {isFullId && referrerDetails === null && !errors.referred_by && (
          <p className="text-red-600 text-xs mt-1">Student ID not found.</p>
        )}

        {referrerDetails && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mt-4 shadow-sm">
            <p className="text-gray-700"><strong>Name: </strong><span className="font-semibold text-red-600">{referrerDetails.name}</span></p>
            <p className="text-gray-700"><strong>Contact: </strong> <span className="font-semibold text-red-600">{referrerDetails.contact}</span></p>
            <p className="text-gray-700"><strong>Student Id: </strong> <span className='text-red-600 font-semibold'>{form.referred_by}</span> </p>
          </div>
        )}
      </div>
    </div>
  );
}
