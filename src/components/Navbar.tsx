import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/colpData';
import { useTheme } from '../context/ThemeContext';
import { assetUrl } from '../utils/assetUrl';
import { PageContainer } from './PageContainer';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--ads-border)] bg-[var(--ads-surface)]">
      <nav aria-label="Primary navigation">
        <PageContainer className="flex h-14 items-center justify-between gap-6">
          <div className="flex items-center gap-8">
            <Link
              to="/"
              className="flex shrink-0 items-center rounded-[3px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ads-brand)]"
              aria-label="COLP home"
            >
              <img
                src={assetUrl('images/main_logo.svg')}
                alt="City of Liberty Paramedicine"
                className="h-6 w-auto sm:h-7"
              />
            </Link>

            <div className="hidden h-14 items-center gap-1 lg:flex">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    [
                      'relative flex h-full items-center px-3 text-sm font-medium transition-colors',
                      isActive
                        ? 'text-[var(--ads-brand-text)] after:absolute after:right-2 after:bottom-0 after:left-2 after:h-[2px] after:bg-[var(--ads-brand)]'
                        : 'text-[var(--ads-text-subtle)] hover:text-[var(--ads-text)]',
                    ].join(' ')
                  }
                >
                  <span className="rounded-[3px] px-2 py-1 hover:bg-[var(--ads-surface-neutral)]">
                    {item.label}
                  </span>
                </NavLink>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-[3px] border border-[var(--ads-border)] bg-[var(--ads-surface)] text-[var(--ads-text-subtle)] transition-colors hover:bg-[var(--ads-surface-neutral)] hover:text-[var(--ads-text)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ads-brand)]"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-menu"
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-[3px] border border-[var(--ads-border)] bg-[var(--ads-surface)] text-[var(--ads-text-subtle)] transition-colors hover:bg-[var(--ads-surface-neutral)] hover:text-[var(--ads-text)] lg:hidden"
            >
              {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </PageContainer>
      </nav>

      {isOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-[var(--ads-border)] bg-[var(--ads-surface)] py-3 lg:hidden"
        >
          <PageContainer className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  [
                    'rounded-[3px] px-3 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-[var(--ads-brand-subtle)] text-[var(--ads-brand-text)]'
                      : 'text-[var(--ads-text-subtle)] hover:bg-[var(--ads-surface-neutral)] hover:text-[var(--ads-text)]',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            ))}
          </PageContainer>
        </div>
      )}
    </header>
  );
}
