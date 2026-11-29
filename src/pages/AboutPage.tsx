import { Link } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import { ABOUT_STORY, DEPARTMENT_DETAILS } from '../data/colpData';
import { Lozenge } from '../components/Lozenge';
import { PageContainer } from '../components/PageContainer';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function AboutPage() {
  useDocumentTitle('About | COLP');

  const bodyParagraphs = ABOUT_STORY.paragraphs.slice(0, -1);
  const closingParagraph = ABOUT_STORY.paragraphs[ABOUT_STORY.paragraphs.length - 1];

  return (
    <article className="py-12 lg:py-16">
      <PageContainer>
        <header>
          <Lozenge appearance="brand">{ABOUT_STORY.eyebrow}</Lozenge>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--ads-text)] sm:text-4xl">
            {ABOUT_STORY.title}
          </h1>
          <p className="mt-1.5 font-display text-lg text-[var(--ads-brand-text)]">
            {ABOUT_STORY.subtitle}
          </p>
        </header>

        <div className="my-8 border-t border-[var(--ads-border)]" />

        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="space-y-5 text-base leading-7 text-[var(--ads-text-subtle)] lg:col-span-8">
            {bodyParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-20 lg:col-span-4">
            <section className="rounded-lg border border-[var(--ads-border)] bg-[var(--ads-surface-raised)] shadow-[var(--ads-shadow-raised)]">
              <div className="border-b border-[var(--ads-border)] px-5 py-3.5">
                <h2 className="font-display text-sm font-semibold text-[var(--ads-text)]">
                  Department overview
                </h2>
              </div>
              <dl className="divide-y divide-[var(--ads-border)] px-5">
                {DEPARTMENT_DETAILS.map((row) => (
                  <div key={row.label} className="flex flex-col gap-0.5 py-3">
                    <dt className="text-xs font-semibold tracking-wide text-[var(--ads-text-subtlest)] uppercase">
                      {row.label}
                    </dt>
                    <dd className="text-sm font-medium text-[var(--ads-text)]">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="rounded-[3px] border-l-4 border-[var(--ads-brand)] bg-[var(--ads-brand-subtle)] p-4">
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ads-brand-text)]" />
                <div>
                  <p className="text-sm leading-6 text-[var(--ads-text)]">{closingParagraph}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link
                      to="/documents"
                      className="inline-flex h-8 items-center gap-1.5 rounded-[3px] bg-[var(--ads-brand)] px-3 text-xs font-medium text-white transition-colors hover:bg-[var(--ads-brand-hover)]"
                    >
                      Documents
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to="/forms"
                      className="inline-flex h-8 items-center rounded-[3px] bg-[var(--ads-surface-neutral)] px-3 text-xs font-medium text-[var(--ads-text)] transition-colors hover:bg-[var(--ads-surface-neutral-hover)]"
                    >
                      Forms
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </PageContainer>
    </article>
  );
}
