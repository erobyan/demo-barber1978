import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Scissors } from 'lucide-react';

const BookingLayout = ({ children }) => {
    return (
        <div className="min-h-screen flex flex-col bg-barber-black">
            {/* Simple Header for booking flow */}
            <header className="bg-barber-gray border-b border-barber-lightGray py-4 sticky top-0 z-50">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 relative flex items-center justify-center">
                    <Link
                        to="/"
                        className="absolute left-4 sm:left-6 text-gray-400 hover:text-white flex items-center gap-2 transition-colors"
                    >
                        <ArrowLeft className="h-5 w-5" />
                        <span className="hidden sm:inline font-sans text-sm uppercase tracking-wider">Volver</span>
                    </Link>

                    <div className="flex items-center gap-2">
                        <Scissors className="h-6 w-6 text-barber-red" />
                        <h1 className="font-display font-bold text-xl uppercase tracking-widest text-white">
                            Reservar Cita
                        </h1>
                    </div>
                </div>
            </header>

            <main className="flex-grow py-8 px-4 sm:px-6">
                <div className="max-w-3xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default BookingLayout;
