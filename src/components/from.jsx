// src/components/InputField.jsx
import React from 'react';

/**
 * @param {object} props
 * @param {string} props.label - The label for the input field.
 * @param {string} props.id - The unique ID for the input field.
 * @param {string} props.type - The type of the input field (e.g., 'text', 'email', 'password').
 * @param {string} [props.placeholder=''] - The placeholder text.
 * @param {object} props.register - The register function from react-hook-form.
 * @param {object} [props.error] - The error object for the field from react-hook-form.
 * @param {string} [props.className=''] - Additional CSS classes for the input.
 * @param {object} [props.validationRules] - Validation rules for react-hook-form.
 */
function InputField({ label, id, type, placeholder = '', register, error, className = '', validationRules }) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-text-light text-sm font-medium mb-2">
        {label}
      </label>
      <input
        type={type}
        id={id}
        placeholder={placeholder}
        {...register(id, validationRules)}
        className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${
          error ? 'border-red-500' : 'border-border-light'
        } ${className}`}
      />
      {error && <p className="text-red-500 text-xs mt-1">{error.message}</p>}
    </div>
  );
}

export default InputField;