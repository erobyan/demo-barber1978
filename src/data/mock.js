export const services = [
    { id: 's1', nombre: 'Corte Clásico', duracionMin: 30, precio: 15.00, popular: true },
    { id: 's2', nombre: 'Degradado (Fade)', duracionMin: 45, precio: 18.00, popular: true },
    { id: 's3', nombre: 'Arreglo de Barba', duracionMin: 30, precio: 12.00, popular: false },
    { id: 's4', nombre: 'Corte + Barba', duracionMin: 60, precio: 25.00, popular: true },
    { id: 's5', nombre: 'Corte a Navaja', duracionMin: 45, precio: 20.00, popular: false },
    { id: 's6', nombre: 'Tinte de Cabello', duracionMin: 60, precio: 30.00, popular: false },
];

export const employees = [
    { id: 'e1', nombre: 'Alejandro', avatarUrl: 'https://ui-avatars.com/api/?name=Alejandro&background=1E1E1E&color=F5F5F5' },
    { id: 'e2', nombre: 'Carlos', avatarUrl: 'https://ui-avatars.com/api/?name=Carlos&background=1E1E1E&color=F5F5F5' },
    { id: 'e3', nombre: 'David', avatarUrl: 'https://ui-avatars.com/api/?name=David&background=1E1E1E&color=F5F5F5' },
];

/**
 * Generates available time slots for a given date and employee.
 * Logic: Every 30 mins from 10:00 to 14:00, and 16:00 to 20:00.
 * Sundays are closed (returns empty).
 * Simulates some random booked slots if employee is specific.
 */
export const getAvailableTimeSlots = (dateString, employeeId) => {
    const dateObj = new Date(dateString);
    const dayOfWeek = dateObj.getDay();

    // Sunday closed
    if (dayOfWeek === 0) return [];

    const baseTimes = [
        // Morning
        '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
        // Afternoon
        '16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30'
    ];

    // Saturday only morning
    if (dayOfWeek === 6) {
        return baseTimes.filter(t => parseInt(t.split(':')[0]) < 14);
    }

    // If no specific employee is selected, return all slots (assuming at least one is free)
    if (!employeeId || employeeId === 'any') {
        return baseTimes;
    }

    // Simulate some slots being taken based on employee + date seed
    // (In a real app, backend would determine this)
    const seed = parseInt(employeeId.replace('e', '')) + dateObj.getDate();
    return baseTimes.filter((_, idx) => (idx + seed) % 5 !== 0); // ~20% chance slot is taken
};

// Generates next 7 days for the calendar
export const generateWeekDays = () => {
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
