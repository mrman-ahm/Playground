/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#090b10',
        surface: {
          50: '#1a2233',
          100: '#151c2a',
          200: '#111722',
          300: '#0d121c',
          DEFAULT: '#111722',
          card: '#131926',
          panel: '#0e1420',
          border: '#1f293d',
          hover: '#192235'
        },
        ops: {
          blue: {
            DEFAULT: '#2563eb',
            light: '#60a5fa',
            glow: 'rgba(37, 99, 235, 0.15)'
          },
          green: {
            DEFAULT: '#10b981',
            light: '#34d399',
            glow: 'rgba(16, 185, 129, 0.15)'
          },
          amber: {
            DEFAULT: '#f59e0b',
            light: '#fbbf24',
            glow: 'rgba(245, 158, 11, 0.15)'
          },
          red: {
            DEFAULT: '#ef4444',
            light: '#f87171',
            glow: 'rgba(239, 68, 68, 0.15)'
          }
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        'panel': '0 4px 20px -2px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05)',
        'modal': '0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.08)',
        'glow-blue': '0 0 20px -3px rgba(37, 99, 235, 0.35)',
      }
    },
  },
  plugins: [],
}
