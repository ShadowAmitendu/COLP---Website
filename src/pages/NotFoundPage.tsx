import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Lozenge } from '../components/Lozenge';
import { PageContainer } from '../components/PageContainer';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('Page not found | COLP');

  return (
    <section className="flex min-h-[60vh] items-center justify-center py-20">
      <PageContainer className="flex flex-col items-center text-center">
        <div className="max-w-md rounded-lg border border-[var(--ads-border)] bg-[var(--ads-surface-raised)] p-8 shadow-[var(--ads-shadow-raised)]">
          <Lozenge appearance="brand">404 error</Lozenge>
          <h1 className="mt-4 font-display text-3xl font-bold text-[var(--ads-text)]">
            Page not found
          </h1>
          <p className="mt-2 text-sm leading-6 text-[var(--ads-text-subtle)]">
            The requested route does not exist. Return to the main COLP page.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex h-9 items-center gap-2 rounded-[3px] bg-[var(--ads-brand)] px-4 text-sm font-medium text-white transition-colors hover:bg-[var(--ads-brand-hover)]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
        </div>
      </PageContainer>
    </section>
  );
}
