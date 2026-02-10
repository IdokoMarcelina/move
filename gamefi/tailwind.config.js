/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#050505',
                foreground: '#ffffff',
                accent: {
                    cyan: '#00f2ff',
                    pink: '#ff00cc',
                },
            },
            backgroundImage: {
                'gradient-neon': 'linear-gradient(135deg, #00f2ff 0%, #ff00cc 100%)',
                'gradient-dark': 'linear-gradient(180deg, #050505 0%, #101012 100%)',
            },
            boxShadow: {
                'neon-cyan-lg': '0 0 30px rgba(0,242,255,0.6)',
                'neon-pink-lg': '0 0 30px rgba(255,0,204,0.6)',
                'neon-cyan-sm': '0 0 25px rgba(0,242,255,0.4)',
                'neon-pink-sm': '0 0 25px rgba(255,0,204,0.4)',
            },
            animation: {
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            }
        },
    },
    plugins: [],
}
