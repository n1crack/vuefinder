export function titleShorten(title: string, length: number = 14): string {
  const suffix = title.length - 8;
  if (!Number.isInteger(length) || length < 0 || suffix <= length) return title;

  // Move a cut back one code unit if it falls inside a surrogate pair.
  const boundary = (index: number) =>
    (title.codePointAt(index - 1) ?? 0) > 0xffff ? index - 1 : index;

  return title.slice(0, boundary(length)) + '..' + title.slice(boundary(suffix));
}
