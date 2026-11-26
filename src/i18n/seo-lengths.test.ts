import { describe, expect, it } from 'vitest';

import { clientGuides, guidesHub } from '@/data/client-guides';
import { liveCountries } from '@/data/countries';
import { aboutPage, contactPage, termsPage } from '@/data/info-pages';
import { topics } from '@/data/topics';
import { localized, reviewedLocales } from '@/i18n/locales';
import { fill, ui } from '@/i18n/ui';

const seo = ui.en.seo;
const pages = [
  ['home', seo.home.title, seo.home.description],
  ['countries', seo.countries.title, seo.countries.description],
  ['licences', seo.licences.title, seo.licences.description],
  ['privacy', seo.privacy.title, seo.privacy.description],
  ['about', aboutPage.seoTitle, aboutPage.description],
  ['contact', contactPage.seoTitle, contactPage.description],
  ['terms', termsPage.seoTitle, termsPage.description],
  ['connect', guidesHub.seoTitle, guidesHub.description],
  ...topics.map((topic) => [topic.slug, topic.seoTitle, topic.description]),
  ...clientGuides.map((guide) => [
    `connect/${guide.clientId}`,
    guide.seoTitle,
    guide.description
  ]),
  ...liveCountries.map((country) => {
    const values = {
      country: country.name.en,
      database: country.database.name,
      office: country.office.name
    };
    return [
      country.slug,
      country.seoEn?.title ?? fill(seo.countryLive.title, values),
      country.seoEn?.description ?? fill(seo.countryLive.description, values)
    ];
  })
];

describe('English SEO text', () => {
  it.each(pages)(
    '%s fits in search results',
    (_page, title = '', description = '') => {
      expect(title.length).toBeLessThanOrEqual(61);
      expect(description.length).toBeLessThanOrEqual(160);
    }
  );
});

const translatedPages = reviewedLocales
  .filter((locale) => locale !== 'en')
  .flatMap((locale) => {
    const text = ui[locale].seo;
    return [
      [`${locale} home`, text.home.title, text.home.description],
      [`${locale} countries`, text.countries.title, text.countries.description],
      [`${locale} licences`, text.licences.title, text.licences.description],
      [`${locale} privacy`, text.privacy.title, text.privacy.description],
      ...liveCountries.map((country) => {
        const values = {
          country: localized(country.name, locale),
          database: country.database.name,
          office: country.office.name
        };
        return [
          `${locale} ${country.slug}`,
          fill(text.countryLive.title, values),
          fill(text.countryLive.description, values)
        ];
      })
    ];
  });

describe('Reviewed translations SEO text', () => {
  it.each(translatedPages)(
    '%s fits in search results',
    (_page, title = '', description = '') => {
      expect(title.length).toBeLessThanOrEqual(61);
      expect(description.length).toBeLessThanOrEqual(160);
    }
  );
});

describe('Indexed SEO titles', () => {
  it('are unique across pages and locales', () => {
    const titles = [...pages, ...translatedPages].map(([, title]) => title);

    expect(
      titles.filter((title, index) => titles.indexOf(title) !== index)
    ).toEqual([]);
  });
});
