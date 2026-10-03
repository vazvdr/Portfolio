import pt from '@/locales/pt.json';
import en from '@/locales/en.json';

const getKeys = (object: unknown, prefix = ''): string[] => {
  if (typeof object !== 'object' || object === null || Array.isArray(object)) {
    return prefix ? [prefix] : [];
  }

  return Object.entries(object).flatMap(([key, value]) => {
    const currentKey = prefix ? `${prefix}.${key}` : key;

    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      return getKeys(value, currentKey);
    }

    return [currentKey];
  });
};

describe('Locale dictionaries', () => {
  it('should have the same structure in PT and EN', () => {
    const ptKeys = getKeys(pt).sort();
    const enKeys = getKeys(en).sort();

    expect(ptKeys).toEqual(enKeys);
  });

  it('should contain all main sections', () => {
    const expectedSections = [
      'hero',
      'menu',
      'social',
      'about',
      'education',
      'works',
      'skills',
      'projects',
      'contacts',
    ];

    expectedSections.forEach((section) => {
      expect(pt).toHaveProperty(section);
      expect(en).toHaveProperty(section);
    });
  });

  it('should have the same number of certificates in both languages', () => {
    expect(pt.education.certificates).toHaveLength(
      en.education.certificates.length,
    );
  });

  it('should have the same number of experiences in both languages', () => {
    expect(pt.works.experiences).toHaveLength(
      en.works.experiences.length,
    );
  });

  it('should have the same number of skills in both languages', () => {
    expect(pt.skills.items).toHaveLength(en.skills.items.length);
  });

  it('should have the same number of projects in both languages', () => {
    expect(pt.projects.items).toHaveLength(en.projects.items.length);
  });

  it('should have the same number of contacts in both languages', () => {
    expect(pt.contacts.items).toHaveLength(en.contacts.items.length);
  });
});