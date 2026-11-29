import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {PROFILE} from '../data/portfolio';

const NAV_ITEMS = [
  {label: 'Home', href: '#home'},
  {label: 'About', href: '#about'},
  {label: 'Works', href: '#works'},
  {label: 'Contact', href: '#contact'},
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#6E76C4]/15 bg-[#06060A]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
        <a
          href="#home"
          className="font-display text-2xl font-semibold tracking-tight text-[#F3F4FA] whitespace-nowrap shrink-0 transition-colors hover:text-[#D93852]"
        >
          {PROFILE.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A2A7C7]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F3F4FA] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#C41E3A] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-sm border border-[#C41E3A]/60 bg-[#9E1B32] px-4 py-2 text-xs font-semibold tracking-wide text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#B8203B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C41E3A]"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#6E76C4]/25 bg-[#0E1020] text-[#E6E8F5] transition-colors hover:border-[#C41E3A]/50 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#6E76C4]/15 bg-[#090A14] px-6 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm font-medium text-[#C5C9E2] transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
