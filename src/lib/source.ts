// Opening a source reference: the slide image in a dialog when the pack
// publishes images, otherwise the link; with neither, a citation card.
import type { SourceLink } from './engine/types.ts';

let dlg: HTMLDialogElement | null = null;

function el<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}, text?: string): HTMLElementTagNameMap[K] {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  if (text) n.textContent = text;
  return n;
}

export function showSource(link: SourceLink): void {
  dlg?.remove();
  dlg = el('dialog', { class: 'src-dialog', 'aria-label': `${link.sourceTitle}, ${link.label}` });
  const head = el('div', { class: 'dlg-head' });
  const t = el('div', { class: 't' }, link.label);
  t.append(el('small', {}, link.sourceTitle));
  const close = el('button', { class: 'dlg-close', type: 'button', 'aria-label': 'Close' }, '×');
  close.addEventListener('click', () => dlg?.close());
  head.append(t, close);
  const body = el('div', { class: 'dlg-body' });
  if (link.image) {
    const img = el('img', { src: link.image, alt: `${link.sourceTitle}, ${link.label}` });
    img.addEventListener('error', () => img.replaceWith(el('p', { class: 'hint' }, 'The slide image could not be loaded (offline?).')));
    body.append(img);
  } else {
    body.append(el('p', { class: 'hint' }, link.kind === 'slides' ? 'This pack does not publish slide images.' : 'No public link for this source.'));
  }
  dlg.append(head, body);
  if (link.href) {
    const foot = el('div', { class: 'dlg-foot' });
    foot.append(el('a', { class: 'btn btn-sm', href: link.href, target: '_blank', rel: 'noopener' }, link.kind === 'video' ? 'Open video at ' + link.label : 'Open source'));
    dlg.append(foot);
  }
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg?.close(); });
  dlg.addEventListener('close', () => { dlg?.remove(); dlg = null; });
  document.body.append(dlg);
  dlg.showModal();
}

/** Tap on a source ref: image → dialog, else follow the link, else citation card. */
export function openSource(link: SourceLink, ev?: Event): void {
  if (link.image || !link.href) {
    ev?.preventDefault();
    showSource(link);
  }
  // otherwise let the anchor navigate (target=_blank)
}

export function linkFromAnchor(a: HTMLAnchorElement): SourceLink {
  return {
    kind: (a.dataset.srcKind as SourceLink['kind']) ?? 'slides',
    label: a.textContent ?? '',
    sourceTitle: a.dataset.srcTitle ?? '',
    href: a.getAttribute('href') ?? undefined,
    image: a.dataset.srcImage,
  };
}

/** Wire every .src-ref inside root. Anchors without href get button semantics. */
export function wireSourceRefs(root: ParentNode = document): void {
  root.querySelectorAll<HTMLAnchorElement>('a.src-ref').forEach((a) => {
    if (a.dataset.wired) return;
    a.dataset.wired = '1';
    if (!a.hasAttribute('href')) {
      a.setAttribute('role', 'button');
      a.setAttribute('tabindex', '0');
      a.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showSource(linkFromAnchor(a)); } });
    }
    a.setAttribute('aria-label', `Source: ${a.dataset.srcTitle}, ${a.textContent}`);
    a.addEventListener('click', (e) => openSource(linkFromAnchor(a), e));
  });
}
