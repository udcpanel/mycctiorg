import React from 'react';

export default function Step1PersonalInfo({ form, handleChange, errors, photoPreview }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <InputField label="Name" name="name" value={form.name} onChange={handleChange} error={errors.name} maxLength={40} />
      <InputField label="Father's Name" name="father_name" value={form.father_name} onChange={handleChange} error={errors.father_name} maxLength={40} />
      <InputField label="Mother's Name" name="mother_name" value={form.mother_name} onChange={handleChange} error={errors.mother_name} maxLength={40} />
      <InputField label="Date of Birth" name="date_of_birth" type="date" value={form.date_of_birth} onChange={handleChange} error={errors.date_of_birth} />
      <InputField label="Age" name="age" type="number" readOnly value={form.age} error={errors.age} />
      <RadioGroup label="Gender" name="gender" options={['male', 'female', 'other']} selected={form.gender} onChange={handleChange} error={errors.gender} />
      <InputField label="Nationality" name="nationality" value={form.nationality || 'Bangladeshi'} onChange={handleChange} error={errors.nationality} />

      {/* Photo Upload Field */}
      <div className="flex flex-col items-start gap-4 md:col-span-2">
        <label htmlFor="photo" className="block text-sm font-medium text-gray-700 mb-2">
          Upload Photo (300×300px, max 5MB)
        </label>
        <div className="flex items-center space-x-4">
          <input
            type="file"
            id="photo"
            name="photo"
            accept="image/*"
            onChange={handleChange}
            className={`block w-full text-sm text-gray-500
              file:mr-4 file:py-2 file:px-4
              file:rounded-full file:border-0
              file:text-sm file:font-semibold
              file:bg-red-50 file:text-red-700
              hover:file:bg-red-100
              focus:outline-none focus:ring-2 focus:ring-red-500/50
              ${errors.photo ? 'border-red-500' : ''}
            `}
          />
          {photoPreview && (
            <div className="w-20 h-20 flex-shrink-0 rounded-full overflow-hidden border-2 border-gray-200 shadow-sm">
              <img 
                src={photoPreview} 
                alt="Photo Preview" 
                className="w-full h-full object-cover" 
              />
            </div>
          )}
        </div>
        {errors.photo && <p className="text-red-600 text-xs mt-1">{errors.photo}</p>}
      </div>
    </div>
  );
}

function InputField({ label, name, type = 'text', value, onChange, error, readOnly = false, maxLength, placeholder }) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
      <input
        type={type}
        name={name}
        id={name}
        readOnly={readOnly}
        maxLength={maxLength}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/50 bg-gray-50 text-gray-800 transition duration-200 ease-in-out
          ${error ? 'border-red-500' : 'border-gray-300'}
        }`}
      />
      {error && <p className="text-red-600 text-xs mt-1">{error}</p>}
    </div>
  );
}

function RadioGroup({ label, name, options, selected, onChange, error }) {
  return (
    <div>
      <span className="block text-sm font-medium text-gray-700 mb-2">{label}</span>
      <div className="flex flex-wrap gap-4">
        {options.map((opt) => (
          <label key={opt} className="inline-flex items-center text-sm cursor-pointer">
            <input
              type="radio"
              name={name}
              value={opt}
              checked={selected === opt}
              onChange={onChange}
              className="form-radio h-4 w-4 text-red-600 border-gray-300 focus:ring-red-500 transition duration-150 ease-in-out"
            />
            <span className="ml-2 text-gray-700">{opt.charAt(0).toUpperCase() + opt.slice(1)}</span>
          </label>
        ))}
      </div>
      {error && <p className="text-red-600 text-xs mt-1">{error}</p>}
    </div>
  );
}
