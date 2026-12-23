import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/styles/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Paleta oficial Amor & Fish Restaurante (Pantone)
        bgDarkGray: '#0F0D0D', // PANTONE 19-4010 My Soul (Negro)
        bgGray: '#181413', // Superficie negra cálida con matiz tabaco
        tobacco: '#6E4C4B', // PANTONE 18-1415 TCX Marron (Marrón Tabaco)
        tobaccoDark: '#231A19', // Marrón tabaco profundo para tarjetas
        borderGray: '#3B2B2A', // Borde sutil en marrón tabaco
        accent: '#CA4286', // PANTONE 18-2330 TCX Fuchsia Fedora (Fucsia)
        accentHover: '#DC5B9C',
        brightWhite: '#F4F5F0', // PANTONE 11-0601 TPX Bright White (Blanco)
      },
      keyframes: {
        zoom: {
          '0%': { scale: '1' },
          '100%': { scale: '1.5' },
        },
        scroll: {
          '0%': { translate: '0% 0%', opacity: '1' },
          '70%,100%': { translate: '0% 200%', opacity: '0' },
        },
      },
      animation: {
        zoom: 'zoom 25s linear forwards',
        scroll: 'scroll 1.75s ease-in forwards infinite',
      },
      fontFamily: {
        bitter: 'var(--bitter)',
      },
    },
  },
  plugins: [],
};
export default config;
