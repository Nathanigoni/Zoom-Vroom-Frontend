/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      // Import fonts
      fontFamily: {
        'sans': ['Helvetica', 'sans-serif'],
        'heading': ['Garnett Semibold', 'sans-serif']
      },

      // Define custom colors
      colors: {
        brand: {
          DEFAULT: '#05444A',
          '200': '#FF8F4C',
        },
        white: '#ffffff',
        grey: {
          DEFAULT: '#cccccc',
          'default': '#dbdbdb48',
        },
        input: '#AAF2F21A',
        'button-brand': '#00aaa8',
        'button-secondary': '#5865f2',
        'text-black': '#000000',
        'text-brand': '#00aaa8',
        'text-brand-dark': '#05444a',
        'text-grey': '#B3B3B3',
        'text-dark': '#666666',
      },

      // Define custom utilities
      borderRadius: {
        '8': '8px',
      },
      gap: {
        '5': '5px',
      },
      transitionTimingFunction: {
        'fast-ease-in': 'cubic-bezier(0.56, 0.06, 0.3, 1.06)',
      },

      // Override default styles
      '*': {
        padding: '0',
        margin: '0',
        boxSizing: 'border-box',
        textDecoration: 'none',
        listStyleType: 'none',
      },

      ':root': {
        // Remove unnecessary whitespace
        '--brand-color': '#05444A',
        '--brand-200': '#FF8F4C',
        /* Fonts */
        '--p-fonts': 'var(--font-sans)',
        '--heading-fonts': 'var(--font-heading)',

        /* Primary */
        '--bg-white': '#ffffff',
        '--bg-brand': '#9AD3DA',
        '--bg-grey': '#cccccc',
        '--bg-default': '#dbdbdb48',
        '--bg-input': '#AAF2F21A',

        /* Button */
        '--button-brand': 'var(--color-button-brand)',
        '--button-secondary': 'var(--color-button-secondary)',

        /* Text */
        '--text-black': '#000000',
        '--text-brand': '#00aaa8',
        '--text-brand-dark': '#05444a',
        '--text-grey': '#B3B3B3',
        '--text-dark': '#666666',
        '--text-white': '#ffffff',
      },

      'body': {
        fontFamily: 'var(--font-sans)',
      },

      'button, input[type="submit"]': {
        position: 'relative',
        padding: '0.7rem 1.6rem',
        backgroundColor: 'var(--color-button-brand)',
        color: 'var(--text-white)',
        border: 'none',
        borderRadius: 'var(--border-8)',
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--gap-5)',
        alignSelf: 'start',
      },

      'input[type="text"], input[type="number"], input[type="password"]': {
        padding: '0.7rem 1.2rem!important',
        borderRadius: '8px!important',
        color: 'var(--text-black)!important',
        border: 'none!important',
      },

      'button svg': {
        fontSize: '20px',
      },

      p: {
        fontFamily: 'var(--p-fonts)',
        fontStyle: 'normal',
        fontWeight: '400',
        fontSize: '16px',
        lineHeight: '25px',
        color: 'var(--text-black)',
      },

      h3: {
        fontFamily: 'var(--heading-fonts)',
        fontSize: '20px',
        fontWeight: '600',
        lineHeight: '33.43px',
      },

      'h3.big': {
        fontFamily: 'var(--heading-fonts)',
        fontSize: '24px',
        fontWeight: '700',
      },

      h2: {
        height: '100%',
        width: '100%',
        fontFamily: 'var(--heading-fonts)',
        /* fontStyle: 'italic', */
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontWeight: '600',
        fontSize: '40px',
        lineHeight: '56px',
        textAlign: 'center',
        color: 'var(--text-brand-dark)',
      },

      '.fast-ease-in': {
        transitionTimingFunction: 'cubic-bezier(0.56, 0.06, 0.3, 1.06)',
      },

      '@media (max-width: 767px)': {
        button: {
          alignSelf: 'unset',
        },

        h2: {
          fontSize: '32px',
        },
      },

      '@media (max-width: 450px)': {
        button: {
          padding: '0.8rem 1.5rem',
        },
      },

      '.gradient': {
        background: 'url(./assets/gradientBg.png)',
        backgroundSize: 'cover',
      },
    },
  },
  plugins: [],
};