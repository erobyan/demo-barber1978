import React from 'react';

const Chip = ({ label, selected = false, onClick, className = '', disabled = false }) => {
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`
        px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border
        ${disabled ? 'opacity-50 cursor-not-allowed border-barber-lightGray text-gray-500 bg-transparent' : ''}
        ${!disabled && selected ? 'bg-barber-red border-barber-red text-white shadow-lg' : ''}
        ${!disabled && !selected ? 'bg-transparent border-barber-lightGray text-barber-white hover:border-white hover:text-white' : ''}
        ${className}
      `}
        >
            {label}
        </button>
    );
};

export default Chip;
