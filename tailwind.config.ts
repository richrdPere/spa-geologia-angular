import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    "./src/**/*.{html,ts}", // Escanea HTML y TS de Angular
  ],
  theme: {
    extend: {
      animation: {
        fadeIn: 'fadeIm 0.3s ease-in-out'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 }
        }
      }
    },
  },
  plugins: [
    require('daisyui'), // Activa DaisyUI
  ],
  // daisyui: {
  //   themes: ["light", "dark", "cupcake"], // Puedes personalizar los temas
  // },
};

export default config;
