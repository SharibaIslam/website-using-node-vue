export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      textStrokeWidth: {
        sm: "1px",
        DEFAULT: "2px",
        lg: "4px",
      },
      textStrokeColor: {
        black: "#000",
        red: "#ff0000",
        white: "#FFFFFF"
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        blink: {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0 },
        },
      },
      animation: {
        fadeIn: 'fadeIn 5s ease-in-out 3',
        slideIn: 'slideIn 4s ease-out 3',
        blink: "blink 13s infinite",
      
      },
    },
    },
  plugins: [
    require('@tailwindcss/forms'),
    // ...
  ],

}

