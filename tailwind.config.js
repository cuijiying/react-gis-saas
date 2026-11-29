/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        geo: {
          void: '#0A0A0F',
          surface: '#0F1117',
          card: '#161922',
          border: '#1E2230',
          text: '#E8ECF4',
          muted: '#8B92A8',
          dim: '#5A6078',
          blue: '#0066CC',
          cyan: '#00D4AA',
          sky: '#00B4D8',
          glow: '#2997FF',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'geo-blue': '0 0 40px 0 rgba(0,102,204,0.2)',
        'geo-cta': '0 0 50px 0 rgba(0,102,204,0.25)',
      },
      backgroundImage: {
        'geo-title': 'linear-gradient(99deg, #0066CC 0%, #00D4AA 50%, #00B4D8 100%)',
        'geo-logo': 'linear-gradient(135deg, #0066CC 0%, #00D4AA 100%)',
        'geo-popular': 'linear-gradient(90deg, #0066CC 0%, #00D4AA 100%)',
        'geo-pro': 'linear-gradient(140deg, rgba(0,102,204,0.08) 0%, rgba(0,212,170,0.05) 100%)',
        'geo-scan': 'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,212,170,0.4) 50%, rgba(0,0,0,0) 100%)',
      },
    },
  },
  plugins: [],
}
