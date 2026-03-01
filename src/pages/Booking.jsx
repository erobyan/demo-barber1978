import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import SectionTitle from '../components/ui/SectionTitle';
import Chip from '../components/ui/Chip';
import { Clock, Calendar, User, CheckCircle2, ChevronLeft, ChevronRight, Edit2, AlertCircle } from 'lucide-react';
import { getReservationMetadata, getAvailability, createBooking } from '../api/bookingApi';

const generateWeekDays = () => {
    const days = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < 7; i++) {
        const d = new Date(today);
        d.setDate(today.getDate() + i);
        days.push(d);
    }
    return days;
};

const formatDate = (date) => {
    if (!date) return '';
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

const Booking = () => {
    const navigate = useNavigate();

    // Metadata State
    const [metadata, setMetadata] = useState(null);
    const [loadingMetadata, setLoadingMetadata] = useState(true);

    // Wizards State
    const [step, setStep] = useState(1);
    const [selectedService, setSelectedService] = useState(null);

    // Date State
    const [weekDays, setWeekDays] = useState([]);
    const [selectedDate, setSelectedDate] = useState(null);
    const [weekOffset, setWeekOffset] = useState(0);

    // Employee & Time
    const [selectedEmployee, setSelectedEmployee] = useState('any');
    const [availableTimes, setAvailableTimes] = useState([]);
    const [loadingTimes, setLoadingTimes] = useState(false);
    const [selectedTime, setSelectedTime] = useState(null);

    // Final Confirmation
    const [isConfirmed, setIsConfirmed] = useState(false);
    const [isBooking, setIsBooking] = useState(false);
    const [bookingError, setBookingError] = useState(null);

    // Fetch Metadata
    useEffect(() => {
        const fetchMeta = async () => {
            try {
                const data = await getReservationMetadata();
                setMetadata(data);
            } catch (error) {
                console.error('Failed to load metadata', error);
            } finally {
                setLoadingMetadata(false);
            }
        };
        fetchMeta();
    }, []);

    // Generate days based on offset
    useEffect(() => {
        const days = generateWeekDays();
        if (weekOffset > 0) {
            days.forEach(d => d.setDate(d.getDate() + (weekOffset * 7)));
        }
        setWeekDays(days);

        if (!selectedDate || weekOffset !== 0) {
            // Find first available day that isn't inherently closed if we had that logic, maybe just pick first day
            setSelectedDate(days[0]);
        }
    }, [weekOffset]);

    // Update available times when Date, Employee or Service changes
    useEffect(() => {
        const fetchAvailability = async () => {
            if (selectedDate && selectedService && step === 2) {
                setLoadingTimes(true);
                try {
                    const dateStr = formatDate(selectedDate);
                    const data = await getAvailability(dateStr, selectedService.id, selectedEmployee, 1);
                    if (data && data.options) {
                        setAvailableTimes(data.options.map(opt => opt.start));
                    } else {
                        setAvailableTimes([]);
                    }
                } catch (err) {
                    console.error('Error fetching availability:', err);
                    setAvailableTimes([]);
                } finally {
                    setLoadingTimes(false);
                    setSelectedTime(null);
                }
            }
        };
        fetchAvailability();
    }, [selectedDate, selectedEmployee, selectedService, step]);

    const handleServiceSelect = (service) => {
        setSelectedService(service);
        setStep(2);
        setSelectedEmployee('any');
    };

    const formatShortDate = (date) => {
        const d = new Date(date);
        const dayName = d.toLocaleDateString('es-ES', { weekday: 'short' }).substring(0, 3);
        const dayNum = d.getDate();
        return { dayName, dayNum };
    };

    const handleConfirm = async () => {
        if (!selectedDate || !selectedTime || !selectedService) return;
        setIsBooking(true);
        setBookingError(null);
        try {
            const dateStr = formatDate(selectedDate);
            const customerInfo = {
                name: "Cliente Online",
                phone: "123456789",
            };

            await createBooking(
                dateStr,
                selectedTime,
                selectedService.id,
                selectedEmployee,
                1,
                customerInfo
            );

            setIsConfirmed(true);
        } catch (err) {
            console.error(err);
            setBookingError("Hubo un error al confirmar la cita. Inténtalo de nuevo.");
        } finally {
            setIsBooking(false);
        }
    };

    if (loadingMetadata) {
        return (
            <div className="flex justify-center items-center min-h-[50vh]">
                <div className="w-12 h-12 border-4 border-barber-red border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    const { reservationTypes = [], resources = [], schedule = {}, latestBookingDays = 30 } = metadata || {};
    // Sort reservationTypes by price or just mock popular ones based on index
    const services = reservationTypes.map((rt, idx) => ({
        ...rt,
        popular: idx < 2 // Just make first two popular for UI
    }));

    // Filter staff based on selected service
    const staffResources = resources.filter(r => {
        if (r.type !== 'staff') return false;
        if (selectedService && r.servicesAllowed && !r.servicesAllowed.includes(selectedService.id)) return false;
        return true;
    });

    const getDailyNote = (date) => {
        if (!date) return null;
        const dateStr = formatDate(date);
        return schedule[dateStr]?.notes;
    };

    const renderServiceSelection = () => (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <SectionTitle title="Selecciona un Servicio" className="mb-8" />

            <div className="mb-10">
                <h3 className="text-xl font-display font-medium text-barber-white mb-4 border-b border-barber-lightGray pb-2">
                    Servicios Populares
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {services.filter(s => s.popular).map(service => (
                        <Card
                            key={service.id}
                            hoverEffect
                            className="cursor-pointer group relative overflow-hidden flex flex-col justify-between p-4 bg-barber-gray"
                            onClick={() => handleServiceSelect(service)}
                        >
                            <div className="absolute top-0 right-0 w-16 h-16 bg-barber-red/10 rounded-bl-full -z-10 transition-transform group-hover:scale-150" />
                            <div className="flex justify-between items-start">
                                <div>
                                    <h4 className="font-sans font-semibold text-lg text-white mb-1 group-hover:text-barber-red transition-colors">
                                        {service.name}
                                    </h4>
                                    <div className="flex items-center text-gray-400 text-sm gap-1">
                                        <Clock className="w-3.5 h-3.5" />
                                        <span>{service.duration} min</span>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className="font-display font-bold text-xl text-white block">
                                        {service.price?.toFixed(2)}€
                                    </span>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="text-xl font-display font-medium text-barber-white mb-4 border-b border-barber-lightGray pb-2">
                    Todos los Servicios
                </h3>
                <div className="flex flex-col gap-3">
                    {services.map(service => (
                        <div
                            key={service.id}
                            onClick={() => handleServiceSelect(service)}
                            className="flex justify-between items-center bg-barber-gray p-4 rounded-lg border border-transparent hover:border-barber-lightGray cursor-pointer transition-all hover:bg-barber-lightGray"
                        >
                            <div>
                                <h4 className="font-sans font-medium text-white">{service.name}</h4>
                                <div className="flex items-center text-gray-400 text-sm gap-1 mt-1">
                                    <Clock className="w-3.5 h-3.5" />
                                    <span>{service.duration} min</span>
                                </div>
                            </div>
                            <span className="font-display font-semibold text-lg text-white">
                                {service.price?.toFixed(2)}€
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    const renderDateTimeSelection = () => {
        const morningTimes = availableTimes.filter(t => parseInt(t.split(':')[0]) < 14);
        const afternoonTimes = availableTimes.filter(t => parseInt(t.split(':')[0]) >= 14);
        const dailyNote = getDailyNote(selectedDate);

        return (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">

                <div className="bg-barber-red/10 border border-barber-red/20 rounded-xl p-4 mb-8 flex justify-between items-center">
                    <div>
                        <p className="text-xs text-barber-red font-bold uppercase tracking-wider mb-1">Servicio Seleccionado</p>
                        <h3 className="text-white font-medium text-lg">{selectedService.name}</h3>
                        <p className="text-gray-400 text-sm">{selectedService.duration} min • {selectedService.price?.toFixed(2)}€</p>
                    </div>
                    <button
                        onClick={() => { setStep(1); setSelectedService(null); }}
                        className="p-2 text-gray-400 hover:text-white bg-barber-gray rounded-full transition-colors"
                        title="Cambiar servicio"
                    >
                        <Edit2 className="w-5 h-5" />
                    </button>
                </div>

                <SectionTitle title="Fecha y Hora" subtitle="Elige tu momento" />

                <div className="mb-8 bg-barber-gray p-4 rounded-xl border border-barber-lightGray">
                    <div className="flex justify-between items-center mb-4">
                        <h4 className="font-medium text-lg text-white flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-barber-red" />
                            {selectedDate ? selectedDate.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' }) : 'Mes'}
                        </h4>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setWeekOffset(Math.max(0, weekOffset - 1))}
                                disabled={weekOffset === 0}
                                className="p-1 rounded-md text-gray-400 hover:text-white disabled:opacity-30 transition-colors"
                            >
                                <ChevronLeft className="w-6 h-6" />
                            </button>
                            <button
                                onClick={() => setWeekOffset(weekOffset + 1)}
                                disabled={(weekOffset + 1) * 7 > latestBookingDays}
                                className="p-1 rounded-md text-gray-400 hover:text-white disabled:opacity-30 transition-colors"
                            >
                                <ChevronRight className="w-6 h-6" />
                            </button>
                        </div>
                    </div>

                    <div className="flex justify-between gap-2 overflow-x-auto pb-2 custom-scrollbar">
                        {weekDays.map(date => {
                            const { dayName, dayNum } = formatShortDate(date);
                            const isSelected = selectedDate && date.toDateString() === selectedDate.toDateString();

                            const today = new Date();
                            today.setHours(0, 0, 0, 0);
                            const diffDays = Math.round((date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
                            const isPastLimit = diffDays >= latestBookingDays;

                            return (
                                <button
                                    key={date.toISOString()}
                                    onClick={() => setSelectedDate(date)}
                                    disabled={isPastLimit}
                                    className={`
                                        flex-shrink-0 flex flex-col items-center justify-center w-14 h-16 rounded-lg border transition-all
                                        ${isPastLimit ? 'opacity-30 cursor-not-allowed border-transparent bg-transparent' :
                                            isSelected ? 'bg-barber-red border-barber-red shadow-lg scale-105' :
                                                'bg-barber-black border-barber-lightGray hover:border-gray-500 hover:bg-barber-lightGray'}
                                    `}
                                >
                                    <span className={`text-xs uppercase font-medium ${isSelected && !isPastLimit ? 'text-white/90' : 'text-gray-400'}`}>
                                        {dayName}
                                    </span>
                                    <span className={`text-lg font-bold ${isSelected && !isPastLimit ? 'text-white' : 'text-gray-200'}`}>
                                        {dayNum}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="mb-8">
                    <h4 className="font-medium text-lg text-white mb-4 flex items-center gap-2">
                        <User className="w-5 h-5 text-barber-red" />
                        Selecciona Barbero
                    </h4>
                    <div className="flex flex-wrap gap-3">
                        <Chip
                            label="Cualquiera"
                            selected={selectedEmployee === 'any'}
                            onClick={() => setSelectedEmployee('any')}
                        />
                        {staffResources.map(emp => (
                            <button
                                key={emp.id}
                                onClick={() => setSelectedEmployee(emp.id)}
                                className={`
                                  flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all duration-200
                                  ${selectedEmployee === emp.id ? 'bg-barber-red border-barber-red text-white' : 'bg-transparent border-barber-lightGray text-gray-300 hover:border-white'}
                                `}
                            >
                                {emp.media && <img src={emp.media} alt={emp.name} className="w-6 h-6 rounded-full object-cover" />}
                                <span className="text-sm font-medium">{emp.name}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mb-8">
                    <h4 className="font-medium text-lg text-white flex items-center gap-2 mb-2">
                        <Clock className="w-5 h-5 text-barber-red" />
                        Horas Disponibles
                    </h4>

                    {dailyNote && (
                        <div className="mb-4 bg-yellow-500/10 border-l-4 border-yellow-500 p-3 rounded-r-lg flex items-start gap-3">
                            <AlertCircle className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                            <p className="text-yellow-200 text-sm leading-relaxed">{dailyNote}</p>
                        </div>
                    )}

                    {loadingTimes ? (
                        <div className="flex gap-2">
                            <div className="w-8 h-8 border-2 border-barber-red border-t-transparent rounded-full animate-spin"></div>
                            <span className="text-gray-400">Cargando...</span>
                        </div>
                    ) : availableTimes.length === 0 ? (
                        <p className="text-gray-400 italic bg-barber-gray p-4 rounded-lg">No hay horas disponibles para esta fecha/barbero.</p>
                    ) : (
                        <div className="space-y-6">
                            {morningTimes.length > 0 && (
                                <div>
                                    <p className="text-sm text-gray-400 mb-3 border-b border-barber-lightGray pb-1">Mañana</p>
                                    <div className="flex flex-wrap gap-3">
                                        {morningTimes.map(time => (
                                            <Chip
                                                key={time}
                                                label={time}
                                                selected={selectedTime === time}
                                                onClick={() => setSelectedTime(time)}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}
                            {afternoonTimes.length > 0 && (
                                <div>
                                    <p className="text-sm text-gray-400 mb-3 border-b border-barber-lightGray pb-1">Tarde</p>
                                    <div className="flex flex-wrap gap-3">
                                        {afternoonTimes.map(time => (
                                            <Chip
                                                key={time}
                                                label={time}
                                                selected={selectedTime === time}
                                                onClick={() => setSelectedTime(time)}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {bookingError && (
                    <div className="mb-4 bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded-lg text-sm">
                        {bookingError}
                    </div>
                )}

                <div className="sticky bottom-4 mt-12 bg-barber-gray p-4 rounded-xl border border-barber-lightGray shadow-2xl flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="text-center sm:text-left w-full sm:w-auto">
                        <p className="text-sm text-gray-400">Total a pagar en local</p>
                        <p className="text-2xl font-display font-bold text-white">{selectedService.price?.toFixed(2)}€</p>
                    </div>
                    <Button
                        size="lg"
                        fullWidth={false}
                        className="w-full sm:w-auto"
                        disabled={!selectedDate || !selectedTime || isBooking}
                        onClick={handleConfirm}
                    >
                        {isBooking ? 'Procesando...' : 'Confirmar Cita'}
                    </Button>
                </div>

            </div>
        );
    };

    const renderSuccess = () => (
        <div className="animate-in zoom-in-95 duration-500 bg-barber-gray p-8 rounded-2xl border border-barber-lightGray text-center mt-10">
            <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-500" />
            </div>
            <h2 className="text-3xl font-display font-bold text-white mb-2 uppercase tracking-tight">¡Cita Confirmada!</h2>
            <p className="text-gray-400 mb-8 max-w-md mx-auto">
                Todo listo. Te esperamos el día seleccionado para ofrecerte el mejor servicio en Barber 1978.
            </p>

            <div className="bg-barber-black rounded-xl p-6 text-left border border-barber-lightGray max-w-sm mx-auto mb-8">
                <h3 className="font-bold text-white mb-4 border-b border-barber-lightGray pb-2">Resumen</h3>
                <ul className="space-y-3 text-sm text-gray-300">
                    <li className="flex justify-between">
                        <span className="text-gray-500">Servicio:</span>
                        <span className="font-medium text-white text-right">{selectedService?.name}</span>
                    </li>
                    <li className="flex justify-between">
                        <span className="text-gray-500">Fecha:</span>
                        <span className="font-medium text-white">{selectedDate?.toLocaleDateString('es-ES')}</span>
                    </li>
                    <li className="flex justify-between">
                        <span className="text-gray-500">Hora:</span>
                        <span className="font-medium text-white">{selectedTime}</span>
                    </li>
                    <li className="flex justify-between border-t border-barber-lightGray pt-3 mt-3">
                        <span className="text-gray-500">Total:</span>
                        <span className="font-bold text-barber-red text-lg">{selectedService?.price?.toFixed(2)}€</span>
                    </li>
                </ul>
            </div>

            <Button onClick={() => navigate('/')} variant="outline" size="md">
                Volver al Inicio
            </Button>
        </div>
    );

    return (
        <div className="pb-20">
            {isConfirmed ? renderSuccess() : (step === 1 ? renderServiceSelection() : renderDateTimeSelection())}
        </div>
    );
};

export default Booking;
