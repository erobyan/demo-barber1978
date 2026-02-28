import React from 'react';
import { Scissors, Instagram, Facebook, MapPin, Phone, Clock } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-barber-black border-t border-barber-lightGray pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">

                    {/* Brand */}
                    <div className="flex flex-col items-center md:items-start">
                        <div className="flex items-center gap-2 mb-4">
                            <Scissors className="h-8 w-8 text-barber-red" />
                            <span className="font-display font-bold text-3xl tracking-tighter text-white uppercase">
                                Barber<span className="text-barber-red">1978</span>
                            </span>
                        </div>
                        <p className="text-gray-400 mt-2 max-w-xs">
                            Tradicíon y estilo moderno se unen para ofrecerte el mejor corte de la ciudad.
                        </p>
                        <div className="flex space-x-4 mt-6">
                            <a href="#" className="text-gray-400 hover:text-barber-red transition-colors">
                                <Instagram className="h-6 w-6" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-barber-red transition-colors">
                                <Facebook className="h-6 w-6" />
                            </a>
                        </div>
                    </div>

                    {/* Contacto */}
                    <div className="flex flex-col items-center md:items-start">
                        <h3 className="text-white font-display font-bold text-xl uppercase tracking-widest mb-6 border-b-2 border-barber-red pb-2 inline-block">
                            Contacto
                        </h3>
                        <ul className="space-y-4 text-gray-400">
                            <li className="flex items-center gap-3">
                                <MapPin className="h-5 w-5 text-barber-red shrink-0" />
                                <span>Calle Principal 123, Madrid</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="h-5 w-5 text-barber-red shrink-0" />
                                <span>+34 600 000 000</span>
                            </li>
                        </ul>
                    </div>

                    {/* Horario */}
                    <div className="flex flex-col items-center md:items-start">
                        <h3 className="text-white font-display font-bold text-xl uppercase tracking-widest mb-6 border-b-2 border-barber-red pb-2 inline-block">
                            Horario
                        </h3>
                        <ul className="space-y-4 text-gray-400">
                            <li className="flex items-start gap-3">
                                <Clock className="h-5 w-5 text-barber-red shrink-0 mt-0.5" />
                                <div flex="flex flex-col">
                                    <p><span className="text-white font-medium">Lunes - Viernes:</span> 10:00 - 14:00 | 16:00 - 20:00</p>
                                    <p className="mt-2"><span className="text-white font-medium">Sábado:</span> 10:00 - 14:00</p>
                                    <p className="mt-2 text-barber-red">Domingo: Cerrado</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="mt-16 pt-8 border-t border-barber-lightGray text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} Barber 1978. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
