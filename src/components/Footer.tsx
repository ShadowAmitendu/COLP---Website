import { Link } from 'react-router-dom';
import { NAV_ITEMS } from '../data/colpData';
import { assetUrl } from '../utils/assetUrl';
import { PageContainer } from './PageContainer';

export function Footer() {
  return (
    <footer className="border-t border-[#2c333a] bg-[#161a1d] text-[#9fadbc]">
      <PageContainer className="flex flex-col items-center justify-between gap-6 py-8 lg:flex-row">
        <Link
          to="/"
          className="rounded-[3px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ads-brand)]"
          aria-label="COLP home"
        >
          <img
            src={assetUrl('images/footer_logo.svg')}
            alt="COLP Footer Logo"
            className="h-7 w-auto"
          />
        </Link>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-6">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-sm font-medium text-[#b6c2cf] transition-colors hover:text-[#ff7847]"
            >
              {item.footerLabel ?? item.label}
            </Link>
          ))}
        </nav>

        <p className="text-sm text-[#8c9bab]">
          © Copyright 2023 COLP, Nostalgic.
        </p>
      </PageContainer>
    </footer>
  );
}
