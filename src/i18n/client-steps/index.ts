import type { ClientSteps } from '@/data/client-text';
import { cs } from '@/i18n/client-steps/cs';
import { da } from '@/i18n/client-steps/da';
import { de } from '@/i18n/client-steps/de';
import { es } from '@/i18n/client-steps/es';
import { et } from '@/i18n/client-steps/et';
import { fi } from '@/i18n/client-steps/fi';
import { fo } from '@/i18n/client-steps/fo';
import { fr } from '@/i18n/client-steps/fr';
import { hr } from '@/i18n/client-steps/hr';
import { isl } from '@/i18n/client-steps/is';
import { it } from '@/i18n/client-steps/it';
import { lt } from '@/i18n/client-steps/lt';
import { mk } from '@/i18n/client-steps/mk';
import { nb } from '@/i18n/client-steps/nb';
import { nl } from '@/i18n/client-steps/nl';
import { pl } from '@/i18n/client-steps/pl';
import { pt } from '@/i18n/client-steps/pt';
import { ro } from '@/i18n/client-steps/ro';
import { sl } from '@/i18n/client-steps/sl';
import { sq } from '@/i18n/client-steps/sq';
import { sv } from '@/i18n/client-steps/sv';
import type { Locale } from '@/i18n/locales';

export const translatedSteps: Partial<Record<Locale, ClientSteps>> = {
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
