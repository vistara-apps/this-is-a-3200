import React from 'react';

export function Input({ 
  icon: Icon, 
  className = '', 
  ...props 
}) {
  const baseStyles = 'w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent';
  
  if (Icon) {
    return (
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Icon className="h-5 w-5 text-gray-400" />
        </div>
        <input
          className={`${baseStyles} pl-10 ${className}`}
          {...props}
        />
      </div>
    );
  }

  return (
    <input
      className={`${baseStyles} ${className}`}
      {...props}
    />
  );
}