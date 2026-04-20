/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    container: {
      center: true,
      // padding: "1rem",   // you can change to 2rem, 3rem etc.
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
      },
    },
    extend: {
      colors: {
        'gray': {
          1: '#707070',
          2: '#666666',
        },
        'blue': {
          1: '#75c5ee',
          2: '#00395f',
          3: '#2575fc',
          4: '#ebf8ff',
          5: '#7DD3FC'
        }
        ,
        borderRadius: {
          'none': '0',
          'sm': '4px',
          'md': '8px',
          'lg': '12px',
          'xl': '14px',
          'xll': '16px',
          '2xl': '20px',
          '3xl': '24px',
          '4xl': '32px',   // custom large radius
          'full': '9999px' // for circles
        }
      },
      borderColor: {
        'blue': {
          1: '#ebf8ff',
          2: '#75c5ee'

        },

      },
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
      },
    },
    divideColor: theme => ({
      'grey': theme('colors.white-2'),

    }),

  },
  plugins: [],
}

