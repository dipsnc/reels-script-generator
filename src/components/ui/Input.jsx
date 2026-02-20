import React from "react";

const Input = ({ label, className = "", ...props }) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-muted mb-1.5 ml-1">
          {label}
        </label>
      )}
      <input
        className={`
          w-full px-4 py-3 rounded-xl border border-border bg-white text-text 
          placeholder:text-muted/60
          focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary
          transition-all duration-200
          hover:border-muted/50
          shadow-sm
          ${className}
        `}
        {...props}
      />
    </div>
  );
};

export default Input;
