/** @type {import('tailwindcss').Config}
 *  Tokens HEREDADOS de osigc.com (/root/osi-website/tailwind.config.js).
 *  La paleta brand (azul OSI) y las fuentes mandan. Ver DESIGN_TOKENS.md.
 */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    screens: {
      xs: '480px', sm: '640px', md: '768px', lg: '1024px', xl: '1280px', '2xl': '1536px',
    },
    extend: {
      colors: {
        // Heredado de osigc.com — NO modificar a ojo
        brand: {
          50: '#EEF4FF', 100: '#D6E6F8', 200: '#AECBF0', 300: '#80A3E5', 400: '#80A3E5',
          500: '#4B75C4', 600: '#0D4D8C', 700: '#0A3D70', 800: '#072D54', 900: '#041D38', 950: '#020E1C',
        },
        accent: { 400: '#80A3E5', 500: '#4B75C4', 600: '#0D4D8C' },
        // Acento BTI — ámbar (deriva de data.inversion #E0A52E); calidez propia sobre el azul OSI
        gold: { 300: '#F7D27A', 400: '#F5C451', 500: '#E0A52E', 600: '#C98A1B' },
        dark: { 800: '#374151', 900: '#1F2937', 950: '#111827' },
        // Sub-paleta de datos (consistente en TODAS las gráficas) — ver DESIGN_TOKENS.md
        data: {
          municipal: '#0D4D8C', // contrato municipal
          patrocinio: '#4B75C4', // patrocinio corporativo
          ayudas: '#80A3E5', // ayudas públicas / UE
          empleo: '#0E9F8E', // empleo (teal accesible)
          inversion: '#E0A52E', // inversión (ámbar)
          ip: '#7C5CBF', // propiedad intelectual (violeta)
        },
        ink: '#212121',
        canvas: '#F7F9FC',
      },
      fontFamily: {
        sans: ['Inter', 'Arial', '"Helvetica Neue"', 'Helvetica', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'Arial', 'sans-serif'],
      },
      maxWidth: { content: '1120px' },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'out-quint': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      boxShadow: {
        card: '0 1px 2px rgba(13,77,140,0.05), 0 8px 24px -10px rgba(13,77,140,0.14)',
        cardhover: '0 2px 4px rgba(13,77,140,0.06), 0 18px 40px -12px rgba(13,77,140,0.22)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out both',
        'slide-up': 'slideUp 0.6s ease-out both',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(16px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
      },
    },
  },
  plugins: [],
}
