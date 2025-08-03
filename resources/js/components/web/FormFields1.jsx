function InputField({ label, name, type = 'text', value, onChange, error, readOnly = false, required = false }) {
  return (
    <div className="col-span-1 py-2">
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        type={type}
        name={name}
        id={name}
        required={required}
        readOnly={readOnly}
        value={value}
        onChange={onChange}
        className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF2323]/50 bg-white ${error ? 'border-red-500' : 'border-gray-300'}`}
      />
      {error && <p className="text-red-600 text-xs mt-1">{error}</p>}
    </div>
  );
}

function TextareaField({ label, name, value, onChange, error }) {
  return (
    <div className="col-span-1 py-2">
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <textarea
        name={name}
        id={name}
        value={value}
        onChange={onChange}
        rows="3"
        className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF2323]/50 bg-white ${error ? 'border-red-500' : 'border-gray-300'}`}
      />
      {error && <p className="text-red-600 text-xs mt-1">{error}</p>}
    </div>
  );
}

function SelectField({ label, name, value, onChange, options, error }) {
  return (
    <div className="col-span-1 py-2">
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <select
        name={name}
        id={name}
        value={value}
        onChange={onChange}
        className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF2323]/50 bg-white ${error ? 'border-red-500' : 'border-gray-300'}`}
      >
        {options.map((opt, idx) => (
          <option key={idx} value={opt}>{opt || '-- Select --'}</option>
        ))}
      </select>
      {error && <p className="text-red-600 text-xs mt-1">{error}</p>}
    </div>
  );
}

function RadioGroup({ label, name, options, selected, onChange, error }) {
  return (
    <div className="col-span-1 py-2">
      <span className="block text-sm font-medium text-gray-700 mb-1">{label}</span>
      <div className="flex gap-4">
        {options.map((opt) => (
          <label key={opt} className="inline-flex items-center">
            <input
              type="radio"
              name={name}
              value={opt}
              checked={selected === opt}
              onChange={onChange}
              className="text-[#FF2323] focus:ring-[#FF2323] mr-2"
            />
            {opt.charAt(0).toUpperCase() + opt.slice(1)}
          </label>
        ))}
      </div>
      {error && <p className="text-red-600 text-xs mt-1">{error}</p>}
    </div>
  );
}
