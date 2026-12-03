import {LetoyaLogo} from './LetoyaLogo';

export function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-[#050505] py-12">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <LetoyaLogo />
          <p className="text-xs text-zinc-400 mt-2">
            Multidisciplinary Art &amp; Textile Studio · Durban, South Africa
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-zinc-400">
          <a href="#gallery" className="hover:text-white transition-colors">
            Gallery
          </a>
          <a href="#disciplines" className="hover:text-white transition-colors">
            Disciplines
          </a>
          <a href="#process" className="hover:text-white transition-colors">
            Process
          </a>
          <a href="#commissions" className="hover:text-white transition-colors">
            Commissions
          </a>
          <span className="text-zinc-600" aria-hidden="true">
            ·
          </span>
          <span className="text-zinc-400">@xoletoya / @thestudiotoya</span>
        </div>

        <p className="text-xs text-zinc-500">
          © {new Date().getFullYear()} Letoya Studio. All original works.
        </p>
      </div>
    </footer>
  );
}
