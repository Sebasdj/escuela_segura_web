// tailwind.config.js
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}', // Asegúrate de incluir todos los archivos Vue
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#4A90E2',
          light: '#5DADE2',
          dark: '#4178C0',
        },
        secondary: {
          DEFAULT: '#81C784',
          light: '#A8E6CF',
          dark: '#66BB6A',
        },
        accent: {
          DEFAULT: '#FAD7A0',
          light: '#F9E79F',
          dark: '#F5C36C',
        },
        background: {
          DEFAULT: '#F7F9FC',
          light: '#FAFAFA',
        },
        text: {
          DEFAULT: '#2C3E50',
          muted: '#34495E',
          inverse: '#FFFFFF',
        },
        error: {
          DEFAULT: '#E57373',
          dark: '#D32F2F',
          light: '#FFCDD2',
        },
      },
    },
  },
  plugins: [],
};
