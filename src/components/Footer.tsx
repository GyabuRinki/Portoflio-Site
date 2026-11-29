import {PROFILE} from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-[#6E76C4]/15 bg-[#06060A] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 text-xs text-[#868CB2] sm:flex-row sm:items-center">
        <span className="font-display text-base font-medium text-[#C5C9E2]">
          {PROFILE.name}
        </span>

        <div className="flex flex-wrap items-center gap-5">
          <a href="#home" className="transition-colors hover:text-[#E5E7F5]">
            Home
          </a>
          <a href="#about" className="transition-colors hover:text-[#E5E7F5]">
            About
          </a>
          <a href="#works" className="transition-colors hover:text-[#E5E7F5]">
            Works
          </a>
          <a href="#contact" className="transition-colors hover:text-[#E5E7F5]">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
