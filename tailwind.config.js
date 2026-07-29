/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'supa-lime': 'var(--supa-lime)',
        'supa-green': 'var(--supa-green)',
        'supa-text': 'var(--supa-text)',
        'supa-brown': '#9c4800',
        'supa-purple': '#260a2f',
        'supa-blue': '#055ff3',
        'supa-yellow': '#ffeb69',
        'supa-grey': 'var(--supa-grey)',
        'supa-lila': '#c6abf9',
        'supa-bg': 'var(--supa-bg)',
        'supa-fg': 'var(--supa-fg)',
        'supa-muted': 'var(--supa-muted)',
      },
      fontFamily: {
        bricolage: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'hero': ['19svw', { lineHeight: '1', letterSpacing: '-0.5rem', fontWeight: '800' }],
        'hero-mobile': ['18svw', { lineHeight: '1', letterSpacing: '-0.5rem', fontWeight: '800' }],
        'marquee': ['12.5vw', { lineHeight: '1', fontWeight: '700' }],
        'marquee-mobile': ['20vw', { lineHeight: '1', fontWeight: '700' }],
        'menu': ['7.5rem', { lineHeight: '1', fontWeight: '600' }],
      },
      borderRadius: {
        'pill': '5rem',
      },
      spacing: {
        '18': '4.5rem',
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
        'marquee-reverse': 'marquee-reverse 30s linear infinite',
        'bullet': 'bullet 7s linear forwards',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        bullet: {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
