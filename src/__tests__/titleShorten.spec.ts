import { describe, expect, it } from 'vitest';
import { titleShorten } from '../utils/titleShorten';

describe('titleShorten', () => {
  it('keeps the existing boundary and suffix for ordinary names', () => {
    expect(titleShorten('')).toBe('');
    expect(titleShorten('abcdefghijklmn\n12345678')).toBe('abcdefghijklmn..12345678');
    expect(titleShorten('abcdefghijklmnopqrstuv')).toBe('abcdefghijklmnopqrstuv');
    expect(titleShorten('abcdefghijklmnopqrstuvw')).toBe('abcdefghijklmn..pqrstuvw');
    expect(titleShorten('abcdefghijklmnopqrstuvwxyz0123456789')).toBe('abcdefghijklmn..23456789');
    expect(titleShorten('abcdefghijk', 0)).toBe('..defghijk');
    expect(titleShorten('x'.repeat(40) + '0123456789', 40)).toBe(
      'x'.repeat(40) + '..23456789'
    );
    expect(titleShorten('abcdefghijklmnopqrstuvwxyz', -1)).toBe('abcdefghijklmnopqrstuvwxyz');
    expect(titleShorten('short', 100)).toBe('short');
  });

  it('does not leave a high surrogate at the prefix boundary', () => {
    expect(titleShorten('ab😀😀😀cd😀😀ef', 3)).toBe('ab..cd😀😀ef');
    expect(titleShorten('a'.repeat(13) + '😀' + 'x'.repeat(16) + '.txt')).toBe(
      'a'.repeat(13) + '..xxxx.txt'
    );
    expect(titleShorten('a'.repeat(12) + '😀' + '0123456789')).toBe(
      'a'.repeat(12) + '😀..23456789'
    );
    expect(titleShorten('a'.repeat(15) + '😀' + 'b'.repeat(12), 16)).toBe(
      'a'.repeat(15) + '..' + 'b'.repeat(8)
    );
    expect(titleShorten('a'.repeat(39) + '😀' + 'b'.repeat(12), 40)).toBe(
      'a'.repeat(39) + '..' + 'b'.repeat(8)
    );
  });

  it('keeps both halves when the suffix starts inside a pair', () => {
    expect(titleShorten('abcdefghijklmn---😀1234567')).toBe('abcdefghijklmn..😀1234567');
    expect(titleShorten('abcdefghijklmn---😀123456')).toBe('abcdefghijklmn..😀123456');
  });

  it('does not discard an unpaired surrogate', () => {
    expect(titleShorten('a'.repeat(13) + '\ud83d' + 'z'.repeat(10))).toBe(
      'a'.repeat(13) + '\ud83d..' + 'z'.repeat(8)
    );
  });
});
