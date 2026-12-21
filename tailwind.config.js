/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        lime: '#C1FF00',
        toast: '#FFB637',
        cream: '#FFF8E7',
        ink: '#101010',
        corp: '#FF3030',
      },
      fontFamily: {
        display: ['"Luckiest Guy"', 'Impact', 'system-ui', 'sans-serif'],
        body: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        brutal: '6px 6px 0 0 #101010',
        'brutal-sm': '3px 3px 0 0 #101010',
        'brutal-lg': '10px 10px 0 0 #101010',
      },
      borderWidth: { 3: '3px', 5: '5px' },
    },
  },
  plugins: [],
}
