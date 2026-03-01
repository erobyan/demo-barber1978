import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import SectionTitle from '../components/ui/SectionTitle';
import Card from '../components/ui/Card';
import { Clock, CheckCircle2 } from 'lucide-react';
import heroImage from '../assets/hero.jpg';
import { getReservationMetadata } from '../api/bookingApi';

const Landing = () => {
    const navigate = useNavigate();
    const [popularServices, setPopularServices] = useState([]);

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const data = await getReservationMetadata();
                if (data && data.reservationTypes) {
                    setPopularServices(data.reservationTypes.slice(0, 3));
                }
            } catch (err) {
                console.error("Error fetching services", err);
            }
        };
        fetchServices();
    }, []);

    // High quality Unsplash barber images
    const galleryImages = [
        "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1521590832167-7bfc17484d20?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&q=80&w=800",
    ];

    return (
        <div className="font-sans text-barber-white">

            {/* HERO SECTION */}
            <section
                id="inicio"
                className="relative min-h-screen flex items-center justify-center -mt-20 overflow-hidden"
            >
                <div className="absolute inset-0">
                    <img
                        src={heroImage}
                        alt="Barber Shop Interior"
                        className="w-full h-full object-cover object-center"
                    />
                </div>

                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-52">
                    <Button
                        size="lg"
                        onClick={() => navigate('/reservar')}
                        className="shadow-[0_10px_40px_rgba(0,0,0,0.8)] hover:shadow-[0_15px_50px_rgba(0,0,0,1)] !font-bold hover:scale-105 rounded-md px-12 py-4 text-lg"
                    >
                        Reservar Ahora
                    </Button>
                </div>
            </section>

            {/* SERVICES SECTION */}
            <section id="servicios" className="py-24 px-4 bg-barber-black">
                <div className="max-w-7xl mx-auto">
                    <SectionTitle
                        title="Nuestros Servicios"
                        subtitle="Lo que mejor hacemos"
                        centered
                    />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
                        {popularServices.map(service => (
                            <Card key={service.id} hoverEffect className="flex flex-col h-full bg-barber-gray/50">
                                <div className="flex-grow">
                                    <h3 className="text-2xl font-display font-bold text-white mb-3 uppercase tracking-wide">
                                        {service.name}
                                    </h3>
                                    <div className="flex items-center text-gray-400 gap-2 mb-6">
                                        <Clock className="w-4 h-4 text-barber-red" />
                                        <span>{service.duration} minutos</span>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between border-t border-barber-lightGray pt-6">
                                    <span className="text-3xl font-display font-bold text-white">
                                        {service.price?.toFixed(2)}€
                                    </span>
                                    <Button variant="outline" size="sm" onClick={() => navigate('/reservar')}>
                                        Agendar
                                    </Button>
                                </div>
                            </Card>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Button variant="ghost" onClick={() => navigate('/reservar')}>
                            Ver todos los servicios &rarr;
                        </Button>
                    </div>
                </div>
            </section>

            {/* ABOUT SECTION */}
            <section id="nosotros" className="py-24 px-4 bg-[#151515] border-y border-barber-lightGray">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
                    <div className="flex-1 space-y-8">
                        <SectionTitle
                            title="Sobre Nosotros"
                            subtitle="Tradicíon desde 1978"
                        />
                        <p className="text-gray-300 text-lg leading-relaxed">
                            En Barber 1978, no solo cortamos el pelo, creamos experiencias. Fundada sobre la base de la barbería clásica pero mirando siempre hacia las últimas tendencias globales, combinamos técnica pura con un trato exquisito.
                        </p>
                        <p className="text-gray-300 text-lg leading-relaxed">
                            Nuestro espacio está diseñado para que te desconectes del ritmo diario y disfrutes de un momento dedicado exclusivamente a tu imagen y bienestar personal.
                        </p>

                        <ul className="space-y-4 pt-4">
                            {[
                                'Barberos profesionales y experimentados',
                                'Productos de la más alta calidad y marcas premium',
                                'Asesoramiento personalizado de imagen estilística',
                                'Ambiente exclusivo con bebida de cortesía'
                            ].map((item, idx) => (
                                <li key={idx} className="flex items-start gap-3">
                                    <CheckCircle2 className="w-6 h-6 text-barber-red shrink-0" />
                                    <span className="text-gray-300">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="flex-1 relative">
                        <div className="aspect-square bg-barber-gray rounded-2xl overflow-hidden relative border-2 border-barber-lightGray/50 shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&q=80&w=1000"
                                alt="Barbero trabajando"
                                className="w-full h-full object-cover opacity-90 grayscale hover:grayscale-0 transition-all duration-700"
                            />
                            <div className="absolute inset-0 bg-barber-red/10 mix-blend-overlay"></div>
                        </div>

                        {/* Decorative element */}
                        <div className="absolute -bottom-6 -left-6 bg-barber-red text-white p-8 rounded-xl shadow-2xl hidden md:block border border-red-900/50">
                            <p className="font-display font-bold text-4xl mb-1">+40</p>
                            <p className="uppercase tracking-widest text-sm font-medium">Años de <br />Experiencia</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* GALLERY SECTION */}
            <section id="galeria" className="py-24 px-4 bg-barber-black">
                <div className="max-w-7xl mx-auto">
                    <SectionTitle
                        title="Nuestra Galería"
                        subtitle="Resultados Impecables"
                        centered
                    />

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-16">
                        {galleryImages.map((src, idx) => (
                            <div
                                key={idx}
                                className="aspect-square bg-barber-gray rounded-xl overflow-hidden group border border-barber-lightGray"
                            >
                                <img
                                    src={src}
                                    alt={`Gallery \${idx + 1}`}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CALL TO ACTION BOTTOM */}
            <section className="py-24 px-4 bg-barber-red relative overflow-hidden text-center">
                <div className="absolute inset-0 bg-black/20" />
                <div className="relative z-10 max-w-3xl mx-auto">
                    <h2 className="text-4xl md:text-6xl font-display font-bold text-white uppercase tracking-tight mb-8">
                        ¿Listo para tu cambio?
                    </h2>
                    <Button
                        variant="secondary"
                        size="lg"
                        onClick={() => navigate('/reservar')}
                        className="text-lg py-5 px-12 shadow-2xl hover:scale-105"
                    >
                        Reservar Cita Ahora
                    </Button>
                </div>
            </section>

        </div>
    );
};

export default Landing;
