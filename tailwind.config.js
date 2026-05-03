/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        dark:    '#0d0d1a',
        card:    '#13132a',
        card2:   '#1a1a35',
        border:  '#2a2a4a',
        muted:   '#8888aa',
        pink:    '#e8579a',
        sky:     '#4fc3f7',
        success: '#4ade80',
        error:   '#f87171',
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(90deg, #e8579a, #4fc3f7)',
      }
    }
  },
  plugins: [],
}
