import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { LEADERSHIP, RESOURCES } from '../data/colpData';
import { Lozenge } from '../components/Lozenge';
import { PageContainer } from '../components/PageContainer';
import { ResourceCard } from '../components/ResourceCard';
import { assetUrl } from '../utils/assetUrl';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function HomePage() {
  useDocumentTitle('Home | COLP');
  const featuredResources = RESOURCES.filter((item) => item.showOnHome);
  const director = LEADERSHIP[0];

  return (
    <>
      <section className="border-b border-[var(--ads-border)] bg-[var(--ads-surface)]">
        <PageContainer className="grid items-center gap-10 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
          <div className="lg:col-span-6">
            <Lozenge appearance="brand">Liberty City EMS</Lozenge>

            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[var(--ads-text)] sm:text-5xl">
              COLP. <span className="text-[var(--ads-brand-text)]">Saving lives.</span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-7 text-[var(--ads-text-subtle)]">
              Join COLP in Liberty City. Our paramedics provide emergency medical care with modern
              equipment. Every second counts.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/documents"
                className="inline-flex h-9 items-center gap-2 rounded-[3px] bg-[var(--ads-brand)] px-4 text-sm font-medium text-white transition-colors hover:bg-[var(--ads-brand-hover)] active:bg-[var(--ads-brand-active)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ads-brand)] focus-visible:ring-offset-2"
              >
                Explore documents
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/about"
                className="inline-flex h-9 items-center rounded-[3px] bg-[var(--ads-surface-neutral)] px-4 text-sm font-medium text-[var(--ads-text)] transition-colors hover:bg-[var(--ads-surface-neutral-hover)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ads-brand)]"
              >
                Read our story
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-[var(--ads-border)] bg-[var(--ads-surface-sunken)] shadow-[var(--ads-shadow-raised)]">
              <img
                src={assetUrl('images/hero_img.png')}
                alt="Liberty City Hospital emergency entrance at night"
                className="h-64 w-full object-cover sm:h-80 lg:h-96"
              />
            </div>
          </div>
        </PageContainer>
      </section>

      <section className="border-b border-[var(--ads-border)] bg-[var(--ads-surface-sunken)] py-14 lg:py-16">
        <PageContainer>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <Lozenge appearance="neutral">Operations</Lozenge>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--ads-text)] sm:text-3xl">
                Get to know us
              </h2>
              <p className="mt-1.5 text-sm text-[var(--ads-text-subtle)]">
                Faster way to play with us. Open our live schedule, SOP, and field guide.
              </p>
            </div>

            <Link
              to="/documents"
              className="inline-flex items-center gap-1 text-sm font-medium text-[var(--ads-brand-text)] hover:underline"
            >
              View all documents
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredResources.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="bg-[var(--ads-surface)] py-14 lg:py-16">
        <PageContainer>
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Lozenge appearance="neutral">Leadership</Lozenge>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--ads-text)] sm:text-3xl">
                Our team
              </h2>
              <p className="mt-3 text-base leading-7 text-[var(--ads-text-subtle)]">
                {director.bio}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="inline-flex h-9 items-center gap-1.5 rounded-[3px] bg-[var(--ads-surface-neutral)] px-3.5 text-sm font-medium text-[var(--ads-text)] transition-colors hover:bg-[var(--ads-surface-neutral-hover)]"
                >
                  A night with COLP
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/forms"
                  className="inline-flex h-9 items-center rounded-[3px] border border-[var(--ads-border)] bg-[var(--ads-surface)] px-3.5 text-sm font-medium text-[var(--ads-text-subtle)] transition-colors hover:bg-[var(--ads-surface-neutral)] hover:text-[var(--ads-text)]"
                >
                  Sub-department forms
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <article className="grid overflow-hidden rounded-lg border border-[var(--ads-border)] bg-[var(--ads-surface-raised)] shadow-[var(--ads-shadow-raised)] sm:grid-cols-12">
                <div className="aspect-square overflow-hidden border-b border-[var(--ads-border)] bg-[#1e4260] sm:col-span-5 sm:aspect-auto sm:border-r sm:border-b-0">
                  <img
                    src={director.image}
                    alt={director.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="flex flex-col justify-between p-6 sm:col-span-7">
                  <div>
                    <Lozenge appearance="brand">{director.division}</Lozenge>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-[var(--ads-text)]">
                      {director.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[var(--ads-text-subtle)]">
                      {director.role}
                    </p>
                    <p className="mt-4 text-sm leading-6 text-[var(--ads-text-subtle)]">
                      Leads department operations, shift coordination, and medical standards across
                      Liberty City and Los Santos.
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[var(--ads-border)] pt-4">
                    <Link
                      to="/documents"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ads-brand-text)] hover:underline"
                    >
                      Open department documents
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
