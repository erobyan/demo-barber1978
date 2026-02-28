import React from 'react';

const Card = ({ children, className = '', hoverEffect = false, ...props }) => {
    return (
        <div
            className={`
        bg-barber-gray border border-barber-lightGray rounded-xl p-6
        transition-all duration-300
        ${hoverEffect ? 'hover:border-barber-red hover:shadow-[0_0_15px_rgba(211,47,47,0.3)] hover:-translate-y-1' : ''}
        ${className}
      `}
            {...props}
        >
            {children}
        </div>
    );
};

export default Card;
