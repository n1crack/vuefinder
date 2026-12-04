import { describe, it, expect, beforeEach } from 'vitest';
import { createConfigStore } from '../stores/config';

describe('config store initial values', () => {
  beforeEach(() => localStorage.clear());

  it('applies prop config when nothing is stored yet', () => {
    const store = createConfigStore('fresh', { view: 'list', theme: 'dark' });
    store.init({ view: 'list', theme: 'dark' });
    expect(store.get('view')).toBe('list');
    expect(store.get('theme')).toBe('dark');
  });

  it('keeps stored values over prop config (#161)', () => {
    createConfigStore('stored', {}).set('view', 'list');
    const store = createConfigStore('stored', { view: 'grid' });
    store.init({ view: 'grid' });
    expect(store.get('view')).toBe('list');
  });
});
