// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Configuración de internacionalización (i18n)
  // Astro genera rutas automáticas para cada idioma:
  //   /        → español (idioma por defecto, sin prefijo)
  //   /en/     → inglés
  //   /fr/     → francés
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en', 'fr'],
    routing: {
      // false = el idioma por defecto NO lleva prefijo en la URL
      // Es decir, español se sirve en "/" en lugar de "/es/"
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
