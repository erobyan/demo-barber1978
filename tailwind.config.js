/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                barber: {
                    red: '#D32F2F', // Deep red for accents
                    redHover: '#B71C1C',
                    black: '#121212', // Near black for main bg
                    gray: '#1E1E1E', // Dark gray for surface/panels
                    lightGray: '#333333',
                    white: '#F5F5F5',
                }
            },
            fontFamily: {
                sans: ['"Inter"', 'sans-serif'],
                display: ['"Oswald"', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
