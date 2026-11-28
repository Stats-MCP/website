import type { CountryText } from '@/data/country-text';
import { cs } from '@/i18n/country-text/cs';
import { da } from '@/i18n/country-text/da';
import { de } from '@/i18n/country-text/de';
import { es } from '@/i18n/country-text/es';
import { et } from '@/i18n/country-text/et';
import { fi } from '@/i18n/country-text/fi';
import { fo } from '@/i18n/country-text/fo';
import { fr } from '@/i18n/country-text/fr';
import { hr } from '@/i18n/country-text/hr';
import { isl } from '@/i18n/country-text/is';
import { it } from '@/i18n/country-text/it';
import { lt } from '@/i18n/country-text/lt';
import { mk } from '@/i18n/country-text/mk';
import { nb } from '@/i18n/country-text/nb';
import { nl } from '@/i18n/country-text/nl';
import { pl } from '@/i18n/country-text/pl';
import { pt } from '@/i18n/country-text/pt';
import { ro } from '@/i18n/country-text/ro';
import { sl } from '@/i18n/country-text/sl';
import { sq } from '@/i18n/country-text/sq';
import { sv } from '@/i18n/country-text/sv';
import type { Locale } from '@/i18n/locales';

export const countryTexts: Partial<Record<Locale, CountryText>> = {
  sl: sl,
  nb: nb,
  da: da,
  sv: sv,
  fi: fi,
  is: isl,
  fo: fo,
  et: et,
  hr: hr,
  nl: nl,
  de: de,
  fr: fr,
  mk: mk,
  sq: sq,
  ro: ro,
  es: es,
  pt: pt,
  cs: cs,
  lt: lt,
  pl: pl,
  it: it
};
