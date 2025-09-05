import React from 'react';

/**
 * @param {object} props
 * @param {string} props.label - The label for the textarea field.
 * @param {string} props.id - The unique ID for the textarea field.
 * @param {string} [props.placeholder=''] - The placeholder text.
 * @param {object} props.register - The register function from react-hook-form.
 * @param {object} [props.error] - The error object for the field from react-hook-form.
 * @param {string} [props.className=''] - Additional CSS classes for the textarea.
 * @param {number} [props.rows=4] - Number of rows for the textarea.
 * @param {object} [props.validationRules] - Validation rules for react-hook-form.
 */
function TextAreaField({ label, id, placeholder = '', register, error, className = '', rows = 4, validationRules }) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-text-light text-sm font-medium mb-2">
        {label}
      </label>
      <textarea
        id={id}
        placeholder={placeholder}
        rows={rows}
        {...register(id, validationRules)}
        className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${
          error ? 'border-red-500' : 'border-border-light'
        } ${className}`}
      ></textarea>
      {error && <p className="text-red-500 text-xs mt-1">{error.message}</p>}
    </div>
  );
}

export default TextAreaField;