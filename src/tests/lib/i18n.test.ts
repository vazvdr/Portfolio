import { getDictionary, locales } from '@/lib/i18n';

describe('i18n', () => {
  it('should contain PT and EN locales', () => {
    expect(locales).toHaveProperty('PT');
    expect(locales).toHaveProperty('EN');
  });

  it('should return the Portuguese dictionary', () => {
    const dictionary = getDictionary('PT');

    expect(dictionary).toBe(locales.PT);
    expect(dictionary.hero.greeting).toBe('Oi, eu sou o');
    expect(dictionary.menu.about).toBe('Sobre');
    expect(dictionary.skills.label).toBe('HABILIDADES');
  });

  it('should return the English dictionary', () => {
    const dictionary = getDictionary('EN');

    expect(dictionary).toBe(locales.EN);
    expect(dictionary.hero.greeting).toBe("Hi, I'm");
    expect(dictionary.menu.about).toBe('About');
    expect(dictionary.skills.label).toBe('SKILLS');
  });

  it('should return the same dictionary reference stored in locales', () => {
    expect(getDictionary('PT')).toBe(locales.PT);
    expect(getDictionary('EN')).toBe(locales.EN);
  });
});