import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Scissors } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const isHome = location.pathname === '/';

    const navLinks = [
        { name: 'Inicio', href: '/#inicio' },
        { name: 'Servicios', href: '/#servicios' },
        { name: 'Galería', href: '/#galeria' },
        { name: 'Nosotros', href: '/#nosotros' },
    ];

    return (
        <nav className="fixed w-full z-50 bg-barber-black/90 backdrop-blur-md border-b border-barber-lightGray">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">

                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <Link to="/" className="flex items-center gap-2">
                            <Scissors className="h-8 w-8 text-barber-red" />
                            <span className="font-display font-bold text-2xl tracking-tighter text-white uppercase">
                                Barber<span className="text-barber-red">1978</span>
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            {isHome && navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-gray-300 hover:text-white hover:text-barber-red px-3 py-2 rounded-md text-sm font-medium transition-colors font-sans uppercase tracking-widest"
                                >
                                    {link.name}
                                </a>
                            ))}
                            {!isHome && (
                                <Link to="/" className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium font-sans uppercase tracking-widest">
                                    Volver a Inicio
                                </Link>
                            )}
                            <Link
                                to="/reservar"
                                className="bg-barber-red text-white hover:bg-barber-redHover px-6 py-2 rounded-sm font-display uppercase tracking-widest text-sm font-semibold transition-all"
                            >
                                Reservar Cita
                            </Link>
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            type="button"
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-barber-gray focus:outline-none"
                        >
                            {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-barber-black border-b border-barber-lightGray">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
                        {isHome && navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="text-gray-300 hover:text-white block px-3 py-4 rounded-md text-base font-medium font-sans uppercase tracking-widest"
                            >
                                {link.name}
                            </a>
                        ))}
                        {!isHome && (
                            <Link to="/" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white block px-3 py-4 text-base font-medium font-sans uppercase tracking-widest">
                                Volver a Inicio
                            </Link>
                        )}
                        <Link
                            to="/reservar"
                            onClick={() => setIsOpen(false)}
                            className="mt-4 block w-full text-center bg-barber-red text-white py-3 rounded-sm font-display uppercase tracking-widest font-semibold"
                        >
                            Reservar Cita
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
