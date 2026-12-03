import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {LetoyaLogo} from './LetoyaLogo';

interface NavbarProps {
  onNavigateCommission: () => void;
}

const NAV_LINKS = [
  {href: '#gallery', label: 'Gallery'},
  {href: '#disciplines', label: 'Disciplines'},
  {href: '#process', label: 'Process'},
  {href: '#commissions', label: 'Commissions'},
];

export function Navbar({onNavigateCommission}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileNav = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    target?.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <header className="sticky top-0 z-40 bg-[#050505]/92 backdrop-blur-md border-b border-zinc-800/80">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          aria-label="Letoya home"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E11D48]"
        >
          <LetoyaLogo />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-zinc-400 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-px after:bg-[#E11D48] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E11D48]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onNavigateCommission}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wide text-[#050505] bg-white hover:bg-[#E11D48] hover:text-white rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
          >
            Book Commission
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-zinc-800 text-white hover:bg-zinc-900 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-zinc-800 bg-[#050505] px-6 py-4 space-y-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleMobileNav(link.href);
              }}
              className="block py-2 text-base font-medium text-zinc-200 hover:text-[#E11D48] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigateCommission();
            }}
            className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#E11D48] rounded-lg hover:bg-[#BE123C] transition-colors cursor-pointer"
          >
            Book Commission
          </button>
        </div>
      )}
    </header>
  );
}
