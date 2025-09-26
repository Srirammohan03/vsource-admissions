import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
				sans: ['Poppins', 'sans-serif'],
			},
      colors: {
        brand: {
          red: "#E3000F",
          blue: "#2563EB",
          yellow: "#FFCE14",
          sky: "#0A9CF9",
          gray: "#E5EBF0",
          surface: "#FFFCFB",
          text: "#3A3A3A",
          darkblue: {
          DEFAULT: "#0a0b1a", // Dark blue background
          foreground: "#ffffff",
        },
        }
        
      },
      boxShadow: {
        soft: "0 10px 25px rgba(0,0,0,0.08)"
      }
    }
  },
  plugins: []
};
export default config;
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}", // include where feestable.tsx lives
  ],
  theme: { extend: {} },
  plugins: [],
  // For Tailwind < v3, you may need:
  // variants: { backgroundColor: ['hover', 'odd', 'even'] }
  safelist: [
    // only if your content globs cannot see the file for some reason
    'odd:bg-gray-50', 'even:bg-red-100', 'hover:bg-rose-100',
  ],
};
