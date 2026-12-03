// Lesson HTML helpers shared by the build-time loader and the pages.

export function slugify(s: string): string {
  return s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export type TocEntry = { id: string; text: string; level: number };

/** Add ids to h2/h3 and wrap tables so they scroll inside the column. */
export function prepareLessonHtml(html: string): { html: string; toc: TocEntry[] } {
  const toc: TocEntry[] = [];
  const used = new Set<string>();
  const out = html
    .replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_, lvl: string, inner: string) => {
      let id = slugify(inner) || 'section';
      while (used.has(id)) id += '-x';
      used.add(id);
      const text = inner.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');
      toc.push({ id, text, level: Number(lvl) });
      return `<h${lvl} id="${id}">${inner}</h${lvl}>`;
    })
    .replace(/<table>/g, '<div class="table-wrap" tabindex="0"><table>')
    .replace(/<\/table>/g, '</table></div>');
  return { html: out, toc };
}
