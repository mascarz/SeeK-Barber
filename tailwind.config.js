/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0A0A0A',
        card: '#111111',
        primary: 'hsl(25, 95%, 53%)',
        border: '#262626',
        muted: '#525252',
        'muted-foreground': '#a3a3a3',
        'accent': '#262626',
        'accent-foreground': '#ffffff',
        'destructive': '#ef4444',
        'success': '#22c55e',
        'warning': '#eab308',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        bebas: ['Bebas Neue', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
