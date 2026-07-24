/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './index.html',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Georgia', 'Lora', 'serif'],
        eyebrow: ['Playfair Display', 'Inter', 'sans-serif'],
        sans: ['Inter', '-apple-system', 'sans-serif'],
      },
      colors: {
        cream: { DEFAULT: '#F8F8F5', dark: '#F0F0EB' },
        surface: { DEFAULT: '#FFFFFF', border: '#E5E7EB' },
        forest: {
          DEFAULT: '#1E5641',
          hover: '#164332',
          light: '#EAF3EF',
          border: '#A8D5C3',
        },
        sage: {
          DEFAULT: '#A3C1B0',
          light: '#E6EFEA',
          border: '#8EB2A0',
        },
        apricot: {
          DEFAULT: '#FCEBD9',
          border: '#F9D4B0',
          text: '#8F4D0E',
        },
        charcoal: { DEFAULT: '#1A1A1A' },
        warmgray: { DEFAULT: '#6B7280', light: '#9CA3AF' },
      },
      borderRadius: {
        card: '12px',
      },
    },
  },
  plugins: [],
};
