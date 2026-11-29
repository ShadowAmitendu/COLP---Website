import { ExternalLink } from 'lucide-react';
import type { ResourceLink } from '../data/colpData';
import { Lozenge } from './Lozenge';

interface ResourceCardProps {
  resource: ResourceLink;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-[var(--ads-border)] bg-[var(--ads-surface-raised)] shadow-[var(--ads-shadow-raised)]">
      <div className="aspect-video overflow-hidden border-b border-[var(--ads-border)] bg-[var(--ads-surface-sunken)]">
        <img
          src={resource.image}
          alt={resource.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <Lozenge appearance="brand">{resource.category}</Lozenge>
          <h3 className="mt-3 font-display text-lg font-semibold text-[var(--ads-text)]">
            {resource.title}
          </h3>
          <p className="mt-1.5 text-sm leading-6 text-[var(--ads-text-subtle)]">
            {resource.description}
          </p>
        </div>

        <a
          href={resource.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-[3px] text-sm font-medium text-[var(--ads-brand-text)] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ads-brand)]"
        >
          {resource.ctaLabel}
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
}
