/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0', transform: 'scale(0.95)' },
                    '100%': { opacity: '1', transform: 'scale(1)' },
                },
                spin: {
                    to: { transform: 'rotate(360deg)' },
                }
            },
            animation: {
                fadeIn: 'fadeIn 0.2s ease-out',
                spin: 'spin 1s linear infinite',
            },
            boxShadow: {
                'card-hover': '0 0 15px rgba(152, 193, 217, 0.2)',
                'glow': '0 4px 14px rgba(238, 108, 77, 0.4)',
            }
        },
    },
    plugins: [],
}
