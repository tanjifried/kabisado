import type { SourceLink } from '../../lib/engine/types.ts';
import { openSource } from '../../lib/source.ts';

/** A source reference chip. Slide image → dialog; link → new tab; neither → citation card. */
export function SourceChip({ link }: { link: SourceLink }) {
  const label = `Source: ${link.sourceTitle}, ${link.label}`;
  if (link.href && !link.image) {
    return <a class="src-chip" data-kind={link.kind} href={link.href} target="_blank" rel="noopener" aria-label={label}>{link.label}</a>;
  }
  return (
    <button type="button" class="src-chip" data-kind={link.kind} aria-label={label} onClick={(e) => openSource(link, e)}>
      {link.label}<span class="src-title"> · {link.sourceTitle}</span>
    </button>
  );
}
