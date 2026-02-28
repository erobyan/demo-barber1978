import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { services, employees, generateWeekDays, getAvailableTimeSlots } from '../data/mock';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import SectionTitle from '../components/ui/SectionTitle';
import Chip from '../components/ui/Chip';
import { Clock, Calendar, User, CheckCircle2, ChevronLeft, ChevronRight, Edit2 } from 'lucide-react';

const Booking = () => {
    const navigate = useNavigate();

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
    const [selectedTime, setSelectedTime] = useState(null);

    // Final Confirmation
    const [isConfirmed, setIsConfirmed] = useState(false);

    // Generate days based on offset
    useEffect(() => {
        const days = generateWeekDays();
        if (weekOffset > 0) {
            days.forEach(d => d.setDate(d.getDate() + (weekOffset * 7)));
        }
        setWeekDays(days);

        // Select first day by default if no date is selected
        if (!selectedDate || weekOffset !== 0) {
            // Find first available day (not sunday)
            const firstAvailable = days.find(d => d.getDay() !== 0);
            if (firstAvailable) setSelectedDate(firstAvailable);
        }
    }, [weekOffset]);

    // Update available times when Date or Employee changes
    useEffect(() => {
        if (selectedDate) {
            const times = getAvailableTimeSlots(selectedDate.toISOString(), selectedEmployee);
            setAvailableTimes(times);
            setSelectedTime(null); // Reset time selection on date/employee change
        }
    }, [selectedDate, selectedEmployee]);

    const handleServiceSelect = (service) => {
        setSelectedService(service);
        setStep(2);
    };

    const formatShortDate = (date) => {
        const d = new Date(date);
        const dayName = d.toLocaleDateString('es-ES', { weekday: 'short' }).substring(0, 3);
        const dayNum = d.getDate();
        return { dayName, dayNum };
    };

    const handleConfirm = () => {
        // Mock save to localStorage
        const booking = {
            service: selectedService,
            date: selectedDate,
            employee: selectedEmployee === 'any' ? 'Cualquiera' : employees.find(e => e.id === selectedEmployee)?.nombre,
            time: selectedTime,
            id: Math.random().toString(36).substr(2, 9)
        };

        const existing = JSON.parse(localStorage.getItem('barber_bookings') || '[]');
        localStorage.setItem('barber_bookings', JSON.stringify([...existing, booking]));

        setIsConfirmed(true);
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
                            className="cursor-pointer group relative overflow-hidden"
                            onClick={() => handleServiceSelect(service)}
                        >
                            <div className="absolute top-0 right-0 w-16 h-16 bg-barber-red/10 rounded-bl-full -z-10 transition-transform group-hover:scale-150" />
                            <div className="flex justify-between items-start">
                                <div>
                                    <h4 className="font-sans font-semibold text-lg text-white mb-1 group-hover:text-barber-red transition-colors">
                                        {service.nombre}
                                    </h4>
                                    <div className="flex items-center text-gray-400 text-sm gap-1">
                                        <Clock className="w-3.5 h-3.5" />
                                        <span>{service.duracionMin} min</span>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className="font-display font-bold text-xl text-white block">
                                        {service.precio.toFixed(2)}€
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
                                <h4 className="font-sans font-medium text-white">{service.nombre}</h4>
                                <div className="flex items-center text-gray-400 text-sm gap-1 mt-1">
                                    <Clock className="w-3.5 h-3.5" />
                                    <span>{service.duracionMin} min</span>
                                </div>
                            </div>
                            <span className="font-display font-semibold text-lg text-white">
                                {service.precio.toFixed(2)}€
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

        return (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">

                {/* Selected Service Summary Header */}
                <div className="bg-barber-red/10 border border-barber-red/20 rounded-xl p-4 mb-8 flex justify-between items-center">
                    <div>
                        <p className="text-xs text-barber-red font-bold uppercase tracking-wider mb-1">Servicio Seleccionado</p>
                        <h3 className="text-white font-medium text-lg">{selectedService.nombre}</h3>
                        <p className="text-gray-400 text-sm">{selectedService.duracionMin} min • {selectedService.precio.toFixed(2)}€</p>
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

                {/* Custom Weekly Calendar */}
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
                                className="p-1 rounded-md text-gray-400 hover:text-white transition-colors"
                            >
                                <ChevronRight className="w-6 h-6" />
                            </button>
                        </div>
                    </div>

                    <div className="flex justify-between gap-2 overflow-x-auto pb-2 custom-scrollbar">
                        {weekDays.map(date => {
                            const { dayName, dayNum } = formatShortDate(date);
                            const isSelected = selectedDate && date.toDateString() === selectedDate.toDateString();
                            const isClosed = date.getDay() === 0;

                            return (
                                <button
                                    key={date.toISOString()}
                                    disabled={isClosed}
                                    onClick={() => setSelectedDate(date)}
                                    className={`
                    flex-shrink-0 flex flex-col items-center justify-center w-14 h-16 rounded-lg border transition-all
                    ${isClosed ? 'opacity-40 cursor-not-allowed border-transparent bg-transparent' : ''}
                    ${isSelected && !isClosed ? 'bg-barber-red border-barber-red shadow-lg scale-105' : ''}
                    ${!isSelected && !isClosed ? 'bg-barber-black border-barber-lightGray hover:border-gray-500 hover:bg-barber-lightGray' : ''}
                  `}
                                >
                                    <span className={`text-xs uppercase font-medium ${isSelected ? 'text-white/90' : 'text-gray-400'}`}>
                                        {dayName}
                                    </span>
                                    <span className={`text-lg font-bold ${isSelected ? 'text-white' : 'text-gray-200'}`}>
                                        {dayNum}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Employee Selection */}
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
                        {employees.map(emp => (
                            <button
                                key={emp.id}
                                onClick={() => setSelectedEmployee(emp.id)}
                                className={`
                  flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all duration-200
                  ${selectedEmployee === emp.id ? 'bg-barber-red border-barber-red text-white' : 'bg-transparent border-barber-lightGray text-gray-300 hover:border-white'}
                `}
                            >
                                <img src={emp.avatarUrl} alt={emp.nombre} className="w-6 h-6 rounded-full" />
                                <span className="text-sm font-medium">{emp.nombre}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Time Selection */}
                <div className="mb-8">
                    <h4 className="font-medium text-lg text-white mb-4 flex items-center gap-2">
                        <Clock className="w-5 h-5 text-barber-red" />
                        Horas Disponibles
                    </h4>

                    {availableTimes.length === 0 ? (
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

                {/* Footer Action */}
                <div className="sticky bottom-4 mt-12 bg-barber-gray p-4 rounded-xl border border-barber-lightGray shadow-2xl flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="text-center sm:text-left w-full sm:w-auto">
                        <p className="text-sm text-gray-400">Total a pagar en local</p>
                        <p className="text-2xl font-display font-bold text-white">{selectedService.precio.toFixed(2)}€</p>
                    </div>
                    <Button
                        size="lg"
                        fullWidth={false}
                        className="w-full sm:w-auto"
                        disabled={!selectedDate || !selectedTime}
                        onClick={handleConfirm}
                    >
                        Confirmar Cita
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
                        <span className="font-medium text-white text-right">{selectedService?.nombre}</span>
                    </li>
                    <li className="flex justify-between">
                        <span className="text-gray-500">Fecha:</span>
                        <span className="font-medium text-white">{selectedDate?.toLocaleDateString('es-ES')}</span>
                    </li>
                    <li className="flex justify-between">
                        <span className="text-gray-500">Hora:</span>
                        <span className="font-medium text-white">{selectedTime}</span>
                    </li>
                    <li className="flex justify-between">
                        <span className="text-gray-500">Barbero:</span>
                        <span className="font-medium text-white">
                            {selectedEmployee === 'any' ? 'Cualquiera' : employees.find(e => e.id === selectedEmployee)?.nombre}
                        </span>
                    </li>
                    <li className="flex justify-between border-t border-barber-lightGray pt-3 mt-3">
                        <span className="text-gray-500">Total:</span>
                        <span className="font-bold text-barber-red text-lg">{selectedService?.precio.toFixed(2)}€</span>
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
