import { describe, expect, it } from 'vitest';

import { liveCountries } from '@/data/countries';
import { topics } from '@/data/topics';

const liveIds = liveCountries.map((country) => country.id);

describe('topics', () => {
  it.each(topics.map((topic) => [topic.slug, topic] as const))(
    '%s lists one table per live country, with an https link',
    (_slug, topic) => {
      const ids = topic.tables.map((table) => table.country);

      expect(new Set(ids).size).toBe(ids.length);
      expect(ids.filter((id) => !liveIds.includes(id))).toEqual([]);
      for (const table of topic.tables) {
        expect(table.url).toMatch(/^https:\/\//);
      }
    }
  );
});
