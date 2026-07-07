/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0B1220',
          light: '#F6F8FC',
        },
        surface: {
          DEFAULT: '#121B2E',
          light: '#FFFFFF',
        },
        border: {
          DEFAULT: 'rgba(148,178,214,0.14)',
          light: 'rgba(11,18,32,0.08)',
        },
        flutter: {
          DEFAULT: '#02569B',
          sky: '#13B9FD',
          deep: '#0842A0',
        },
        amber: {
          DEFAULT: '#FFB300',
        },
        ash: '#8291A8',
        paper: '#EDF2FA',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'flutter-gradient': 'linear-gradient(135deg, #13B9FD 0%, #02569B 60%, #0842A0 100%)',
        'radial-glow': 'radial-gradient(circle at 50% 0%, rgba(19,185,253,0.16), transparent 60%)',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(2,86,155,0.18)',
        device: '0 30px 60px -20px rgba(2,10,25,0.6)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px) rotate(var(--tilt, 0deg))' },
          '50%': { transform: 'translateY(-14px) rotate(var(--tilt, 0deg))' },
        },
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
        pulseDot: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(19,185,253,0.45)' },
          '70%': { boxShadow: '0 0 0 10px rgba(19,185,253,0)' },
        },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        blink: 'blink 1s step-end infinite',
        pulseDot: 'pulseDot 2s ease-out infinite',
      },
    },
  },
  plugins: [],
};
