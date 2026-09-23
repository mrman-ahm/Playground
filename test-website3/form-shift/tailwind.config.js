/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Archivo', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        carbon: {
          DEFAULT: '#0A0A0A',
          subtle: '#121212',
          surface: '#18181A',
          border: '#28282B',
        },
        paper: {
          DEFAULT: '#F3F1EC',
          dim: '#C4C2BC',
          muted: '#8E8D88',
        },
        vermilion: {
          DEFAULT: '#FF3815',
          dark: '#D82806',
          bright: '#FF5233',
        },
        concrete: '#5E5D58',
        steel: '#242426'
      }
    },
  },
  plugins: [],
}
