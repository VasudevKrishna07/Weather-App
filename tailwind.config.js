/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.js"
  ],
  theme: {
    extend: {
      // any custom theming goes here
      
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    // add other plugins here
  ],
};
