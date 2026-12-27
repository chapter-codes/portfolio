/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {},
    fontFamily:{
      'inter':['Inter', "sans-serif"],
      'poppins':['Poppins', "sans-serif"],
      'playpen':['Playpen Sans', 'cursive'],
      'rubik':['Rubik', 'sans-serif'],
      'quick-sand':['Quicksand', 'sans-serif'],
      'ephesis':['Ephesis', 'sans-serif'],
    }
  },
  plugins: [],
}

// font-family: 'Inter', sans-serif;
// font-family: , cursive;
// font-family: 'Rubik', sans-serif;
