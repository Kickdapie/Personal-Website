/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        void: '#050505',
        panel: '#0a0a0a',
        line: '#2a2a2a',
        mute: '#8a8a8a',
        glow: {
          DEFAULT: '#52ffb8',
          dim: '#2a9d6e',
          soft: 'rgba(82, 255, 184, 0.15)',
        },
        alert: '#ff4d6a',
      },
      fontFamily: {
        pixel: ['var(--font-pixel)', 'monospace'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 20px rgba(82, 255, 184, 0.12)',
        'glow-lg': '0 0 40px rgba(82, 255, 184, 0.18)',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { textShadow: '0 0 8px rgba(82,255,184,0.45), 0 0 24px rgba(82,255,184,0.2)' },
          '50%': { textShadow: '0 0 14px rgba(82,255,184,0.7), 0 0 36px rgba(82,255,184,0.35)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
      },
      animation: {
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        'fade-up': 'fade-up 0.6s ease-out both',
        blink: 'blink 1.1s step-end infinite',
      },
    },
  },
  plugins: [],
}
