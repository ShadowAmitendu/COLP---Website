import { useState } from 'react';
import { RESOURCES, type ResourceLink } from '../data/colpData';
import { Lozenge } from '../components/Lozenge';
import { PageContainer } from '../components/PageContainer';
import { ResourceCard } from '../components/ResourceCard';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

type CategoryFilter = 'All' | ResourceLink['category'];

const FILTER_OPTIONS: CategoryFilter[] = [
  'All',
  'Operations',
  'Protocols',
  'Field guide',
  'Media',
];

export function DocumentsPage() {
  useDocumentTitle('Documents | COLP');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');

  const visibleResources =
    selectedCategory === 'All'
      ? RESOURCES
      : RESOURCES.filter((item) => item.category === selectedCategory);

  return (
    <section className="py-12 lg:py-16">
      <PageContainer>
        <div>
          <Lozenge appearance="brand">Resources</Lozenge>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--ads-text)] sm:text-4xl">
            Documents that might be useful
          </h1>
          <p className="mt-2 max-w-2xl text-base text-[var(--ads-text-subtle)]">
            Open COLP rosters, standard operating procedures, field cheat sheets, and patrol
            videos.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter documents by category"
          className="mt-8 flex flex-wrap gap-1 border-b border-[var(--ads-border)]"
        >
          {FILTER_OPTIONS.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={[
                  'relative px-3.5 py-2.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ads-brand)]',
                  isActive
                    ? 'text-[var(--ads-brand-text)] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:bg-[var(--ads-brand)]'
                    : 'text-[var(--ads-text-subtle)] hover:bg-[var(--ads-surface-neutral)] hover:text-[var(--ads-text)]',
                ].join(' ')}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {visibleResources.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
