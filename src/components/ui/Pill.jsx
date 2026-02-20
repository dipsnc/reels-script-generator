import React from "react";

const Pill = ({ children, isSelected = false, onClick, className = "" }) => {
  return (
    <button
      onClick={onClick}
      className={`
        px-4 py-2 rounded-full text-sm font-medium transition-all duration-200
        border
        ${
          isSelected
            ? "bg-primary text-white border-primary shadow-md shadow-primary/25 scale-[1.02]"
            : "bg-white text-muted border-border hover:border-primary/50 hover:text-primary hover:bg-primary/5"
        }
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Pill;
