import { describe, it, expect } from 'vitest';
import { flushPromises } from '@vue/test-utils';
import { useI18n, selectPluralForm, type PluralForms } from '../composables/useI18n';

const localeModules = import.meta.glob('../locales/*.js', { eager: true }) as Record<
  string,
  { default: Record<string, unknown> }
>;
const locales = Object.fromEntries(
  Object.entries(localeModules).map(([p, m]) => [p.match(/(\w+)\.js$/)![1], m.default])
);

const render = (locale: string, key: string, n: number) => {
  const value = locales[locale]![key];
  const form = typeof value === 'object' ? selectPluralForm(value as PluralForms, n, locale) : value;
  return String(form).replace('%s', String(n));
};

describe('plural translations (#285)', () => {
  it('English status bar count', () => {
    expect(render('en', '%s items', 0)).toBe('0 items');
    expect(render('en', '%s items', 1)).toBe('1 item');
    expect(render('en', '%s items', 2)).toBe('2 items');
  });

  it('uses CLDR categories (Russian few/many, French zero=one)', () => {
    expect(render('ru', '%s items', 1)).toBe('1 элемент');
    expect(render('ru', '%s items', 3)).toBe('3 элемента');
    expect(render('ru', '%s items', 5)).toBe('5 элементов');
    expect(render('fr', '%s items', 0)).toBe('0 élément');
  });

  it('falls back to `other` for missing categories and odd locale ids', () => {
    expect(render('zhCN', '%s items', 1)).toBe('1 个项目');
    expect(selectPluralForm({ other: 'x' }, 1, 'not a locale!')).toBe('x');
    expect(selectPluralForm({ one: 'a', other: 'b' }, undefined, 'en')).toBe('b');
  });

  it('every locale defines the key, and every plural object has `other`', () => {
    for (const [name, data] of Object.entries(locales)) {
      expect(data['%s items'], name).toBeDefined();
      for (const [key, value] of Object.entries(data)) {
        if (key !== 'uppy' && value && typeof value === 'object') {
          expect(typeof (value as PluralForms).other, `${name}: ${key}`).toBe('string');
        }
      }
    }
  });

  it('t() picks the form from the count', async () => {
    localStorage.clear();
    const storage = { getStore: () => undefined, setStore: () => {} };
    const i18n = useI18n(storage, 'en', { emit: () => {} }, { en: locales.en });
    await flushPromises();
    expect(i18n.t('%s items', 1)).toBe('1 item');
    expect(i18n.t('%s items', 7)).toBe('7 items');
    expect(i18n.t('%s item(s) selected.', 1)).toBe('1 item selected.');
    expect(i18n.t('Unknown %s key', 1)).toBe('Unknown 1 key');
  });
});
