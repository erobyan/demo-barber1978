import React from 'react';

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    className = '',
    disabled = false,
    ...props
}) => {
    const baseStyles = 'inline-flex items-center justify-center font-display font-medium uppercase tracking-wider transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-barber-black disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
        primary: 'bg-barber-red hover:bg-barber-redHover text-white focus:ring-barber-red',
        outline: 'border-2 border-barber-red text-barber-red hover:bg-barber-red hover:text-white focus:ring-barber-red',
        ghost: 'text-barber-white hover:text-barber-red focus:ring-barber-red',
        secondary: 'bg-barber-lightGray hover:bg-white hover:text-barber-black text-white focus:ring-white',
    };

    const sizes = {
        sm: 'text-xs px-4 py-2',
        md: 'text-sm px-6 py-3',
        lg: 'text-base md:text-lg px-8 py-4',
    };

    return (
        <button
            className={`
        ${baseStyles}
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
            disabled={disabled}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
