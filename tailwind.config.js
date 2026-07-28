import daisyui from 'daisyui';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {},
  },
  daisyui: {
    themes: [
      {
        socialhub: {
          primary: '#4f46e5',
          'primary-content': '#ffffff',
          secondary: '#0d9488',
          'secondary-content': '#ffffff',
          accent: '#f59e0b',
          'accent-content': '#1c1917',
          neutral: '#1e293b',
          'neutral-content': '#f8fafc',
          'base-100': '#ffffff',
          'base-200': '#f4f5f9',
          'base-300': '#e5e7ef',
          'base-content': '#1e1b2e',
          info: '#0ea5e9',
          success: '#16a34a',
          warning: '#f59e0b',
          error: '#dc2626',
          '--rounded-box': '1rem',
          '--rounded-btn': '0.75rem',
          '--rounded-badge': '1rem',
        },
      },
      {
        socialhubdark: {
          primary: '#818cf8',
          'primary-content': '#1e1b4b',
          secondary: '#2dd4bf',
          'secondary-content': '#042f2e',
          accent: '#fbbf24',
          'accent-content': '#1c1917',
          neutral: '#0f172a',
          'neutral-content': '#e2e8f0',
          'base-100': '#111827',
          'base-200': '#1a2333',
          'base-300': '#26324a',
          'base-content': '#e5e7eb',
          info: '#38bdf8',
          success: '#4ade80',
          warning: '#fbbf24',
          error: '#f87171',
          '--rounded-box': '1rem',
          '--rounded-btn': '0.75rem',
          '--rounded-badge': '1rem',
        },
      },
    ],
  },
  plugins: [daisyui],
};
