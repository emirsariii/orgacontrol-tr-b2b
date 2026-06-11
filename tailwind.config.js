/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Nunito',   'system-ui', 'sans-serif'],
        body:    ['DM Sans',  'system-ui', 'sans-serif'],
        sans:    ['DM Sans',  'system-ui', 'sans-serif'],
      },
      colors: {
        /* ── Marka paleti ── */
        brand: {
          50:  '#EEF5FF',
          100: '#D9EAFF',
          200: '#AACFFF',
          400: '#4B9EFF',
          500: '#2F80ED',
          600: '#1A65D6',
          700: '#144FAA',
        },
        kids: {
          orange: '#FF6B35',   /* Canlı turuncu     */
          yellow: '#FFD23F',   /* Parlak sarı        */
          mint:   '#06C270',   /* Taze yeşil         */
          violet: '#7C3AED',   /* Mor                */
          pink:   '#F72585',   /* Pembe vurgu        */
          sky:    '#4CC9F0',   /* Açık mavi          */
        },
        warm: {
          50:  '#FFFBF5',   /* Sayfa arka planı   */
          100: '#FFF5E8',
          200: '#FFE8C8',
        },
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
        '5xl': '2.5rem',
        'blob': '60% 40% 55% 45% / 45% 50% 50% 55%',
      },
      boxShadow: {
        'soft':      '0 2px 16px rgba(0,0,0,0.06)',
        'card':      '0 4px 24px rgba(0,0,0,0.08)',
        'card-hover':'0 12px 40px rgba(0,0,0,0.14)',
        'blue':      '0 4px 20px rgba(26,101,214,0.30)',
        'orange':    '0 4px 20px rgba(255,107,53,0.30)',
        'kids':      '0 8px 32px rgba(124,58,237,0.20)',
        'glow-blue': '0 0 30px rgba(47,128,237,0.40)',
      },
      animation: {
        'fade-up':    'fadeUp   0.6s cubic-bezier(.22,.68,0,1.2) both',
        'fade-in':    'fadeIn   0.5s ease-out both',
        'scale-in':   'scaleIn  0.45s cubic-bezier(.22,.68,0,1.2) both',
        'float':      'float    4s ease-in-out infinite',
        'wiggle':     'wiggle   0.6s ease-in-out',
        'bounce-in':  'bounceIn 0.7s cubic-bezier(.22,.68,0,1.5) both',
        'shimmer':    'shimmer  1.5s linear infinite',
        'spin-slow':  'spin     8s linear infinite',
        'pulse-soft': 'pulseSoft 2.5s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%':   { opacity: '0', transform: 'scale(0.92)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(-1deg)' },
          '50%':       { transform: 'translateY(-10px) rotate(1deg)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-5deg)' },
          '50%':       { transform: 'rotate(5deg)' },
        },
        bounceIn: {
          '0%':   { opacity: '0', transform: 'scale(0.7)' },
          '70%':  { transform: 'scale(1.05)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%':       { opacity: '0.6' },
        },
      },
    },
  },
  plugins: [],
};
