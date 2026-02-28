import React from 'react';

const SectionTitle = ({ title, subtitle, centered = false, className = '' }) => {
    return (
        <div className={`mb-10 ${centered ? 'text-center' : ''} ${className}`}>
            {subtitle && (
                <p className="text-barber-red font-sans font-medium uppercase tracking-widest text-sm mb-2">
                    {subtitle}
                </p>
            )}
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white uppercase tracking-tight">
                {title}
            </h2>
            <div className={`h-1 w-16 bg-barber-red mt-4 ${centered ? 'mx-auto' : ''}`} />
        </div>
    );
};

export default SectionTitle;
