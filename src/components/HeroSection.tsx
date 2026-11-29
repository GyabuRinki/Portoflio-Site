import {ArrowDownRight} from 'lucide-react';
import {PROFILE} from '../data/portfolio';
import {ResilientImage} from './ResilientImage';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#6E76C4]/15 bg-[#06060A]"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 70% 55% at 20% 20%, rgba(78, 86, 174, 0.14), transparent 70%), radial-gradient(ellipse 55% 45% at 85% 30%, rgba(168, 24, 48, 0.12), transparent 70%)',
        }}
      />

      {/* Account Layout Banner & Overlapping Portrait */}
      <div className="relative mx-auto max-w-6xl px-6 pt-8">
        <div className="relative h-44 w-full overflow-hidden border border-[#6E76C4]/20 bg-[#0B0C18] sm:h-60 md:h-72">
          <ResilientImage
            src={PROFILE.bannerSrc}
            alt={`${PROFILE.name} banner`}
            mode="cover"
            className="h-full w-full"
            priority
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06060A] via-[#080915]/40 to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 -mt-14 flex flex-col gap-5 px-2 sm:-mt-16 sm:flex-row sm:items-end sm:justify-between sm:px-6">
          <div className="flex items-end gap-5">
            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-[#C41E3A]/80 bg-[#0B0C18] p-0.5 shadow-xl shadow-black/70 sm:h-28 sm:w-28">
              <ResilientImage
                src={PROFILE.pfpSrc}
                alt={`${PROFILE.name} profile picture`}
                mode="cover"
                className="h-full w-full rounded-full"
                priority
              />
            </div>

            <div className="pb-1">
              <p className="text-xs font-medium text-[#959BC2]">{PROFILE.twitter.handle}</p>
              <p className="mt-0.5 text-sm font-medium text-[#E0E2F2]">{PROFILE.tagline}</p>
            </div>
          </div>

          <div className="flex items-center gap-5 pb-1 text-xs font-medium text-[#A4AAD0]">
            <a
              href={PROFILE.twitter.url}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              Twitter / X
            </a>
            <a
              href={PROFILE.tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              TikTok
            </a>
          </div>
        </div>
      </div>

      {/* Main Intro Content */}
      <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-10 md:pb-24 md:pt-12">
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#F4F5FB] text-balance sm:text-5xl">
            {PROFILE.greeting}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A8AED0] sm:text-lg">
            {PROFILE.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href="#works"
              className="inline-flex items-center gap-2 rounded-sm bg-[#9E1B32] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#B8203B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C41E3A]"
            >
              <span>View Works</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href="#about"
              className="inline-flex items-center py-2 text-sm font-medium text-[#C8CCE6] whitespace-nowrap shrink-0 border-b border-[#6E76C4]/35 transition-colors duration-150 hover:border-[#C41E3A] hover:text-white"
            >
              About Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
