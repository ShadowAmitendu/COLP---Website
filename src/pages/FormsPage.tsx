import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardList, Info } from 'lucide-react';
import { Lozenge } from '../components/Lozenge';
import { PageContainer } from '../components/PageContainer';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function FormsPage() {
  useDocumentTitle('Sub-department forms | COLP');

  return (
    <section className="py-12 lg:py-16">
      <PageContainer>
        <div>
          <Lozenge appearance="brand">Intake</Lozenge>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--ads-text)] sm:text-4xl">
            Sub-department forms
          </h1>
          <p className="mt-2 max-w-2xl text-base text-[var(--ads-text-subtle)]">
            Application forms for COLP divisions and cadet intake.
          </p>
        </div>

        <div className="mt-8 rounded-[3px] border-l-4 border-[var(--ads-brand)] bg-[var(--ads-brand-subtle)] p-4">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ads-brand-text)]" />
            <div>
              <p className="text-sm font-semibold text-[var(--ads-text)]">
                Forms are closed right now.
              </p>
              <p className="mt-1 text-sm text-[var(--ads-text-subtle)]">
                Review the SOP and roster while applications are prepared.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-lg border border-[var(--ads-border)] bg-[var(--ads-surface-raised)] p-10 text-center shadow-[var(--ads-shadow-raised)] sm:p-14">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--ads-surface-neutral)] text-[var(--ads-brand-text)]">
            <ClipboardList className="h-6 w-6" />
          </div>

          <h2 className="mt-5 font-display text-2xl font-bold text-[var(--ads-text)] sm:text-3xl">
            Coming soon
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-base text-[var(--ads-text-subtle)]">
            Get ready to join the team and help Liberty City residents.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/documents"
              className="inline-flex h-9 items-center gap-2 rounded-[3px] bg-[var(--ads-brand)] px-4 text-sm font-medium text-white transition-colors hover:bg-[var(--ads-brand-hover)] active:bg-[var(--ads-brand-active)]"
            >
              Open documents
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/"
              className="inline-flex h-9 items-center rounded-[3px] bg-[var(--ads-surface-neutral)] px-4 text-sm font-medium text-[var(--ads-text)] transition-colors hover:bg-[var(--ads-surface-neutral-hover)]"
            >
              Back to home
            </Link>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
