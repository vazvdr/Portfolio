import pt from '@/locales/pt.json';
import en from '@/locales/en.json';

export const locales = {
  PT: pt,
  EN: en,
};

export type Locale = keyof typeof locales;
export function getDictionary(locale: Locale) {
  return locales[locale];
}