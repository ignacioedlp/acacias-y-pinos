/**
 * index.ts - Módulo central de internacionalización (i18n)
 *
 * Este archivo:
 * 1. Re-exporta las traducciones de cada idioma
 * 2. Define los tipos TypeScript para type-safety
 * 3. Provee funciones helper para obtener traducciones
 *
 * Uso en un componente Astro:
 *   import { getTranslations } from "../i18n";
 *   const t = getTranslations(Astro.currentLocale);
 *   // t.nav.home → "Inicio" (si el locale es "es")
 */
import { es } from "./es";
import { en } from "./en";
import { fr } from "./fr";

// El tipo Translations se basa en el archivo español (el de referencia).
// Así TypeScript verifica que los demás idiomas tengan las mismas keys.
export type Translations = typeof es;

// Mapa de traducciones: asocia cada código de idioma con su objeto
const translations: Record<string, Translations> = { es, en, fr };

// Constantes de configuración de idiomas
export const locales = ["es", "en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

// Labels legibles para el selector de idioma
export const localeLabels: Record<Locale, string> = {
  es: "ES",
  en: "EN",
  fr: "FR",
};

/**
 * Obtiene el objeto de traducciones para un idioma dado.
 * Si el idioma no existe o es undefined, devuelve español por defecto.
 *
 * @param locale - El código de idioma (ej: "es", "en", "fr")
 * @returns El objeto con todas las traducciones para ese idioma
 */
export function getTranslations(locale: string | undefined): Translations {
  return translations[locale ?? defaultLocale] ?? translations[defaultLocale];
}

/**
 * Genera el prefijo de URL para un idioma dado.
 * El idioma por defecto (español) no lleva prefijo.
 *
 * Ejemplos:
 *   getLocalePrefix("es") → ""      (español está en /)
 *   getLocalePrefix("en") → "/en"   (inglés está en /en/)
 *   getLocalePrefix("fr") → "/fr"   (francés está en /fr/)
 *
 * @param locale - El código de idioma
 * @returns El prefijo para URLs
 */
export function getLocalePrefix(locale: string | undefined): string {
  if (!locale || locale === defaultLocale) return "";
  return `/${locale}`;
}
