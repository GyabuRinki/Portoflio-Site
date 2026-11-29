import {useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import {ILLUSTRATIONS, ROBLOX_WORKS} from '../data/portfolio';
import {ResilientImage} from './ResilientImage';

type WorksTab = 'illustrations' | 'roblox';

interface LightboxMedia {
  src: string;
  alt: string;
  caption?: string;
}

export function WorksSection() {
  const [activeTab, setActiveTab] = useState<WorksTab>('illustrations');
  const [lightboxList, setLightboxList] = useState<LightboxMedia[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedMedia: LightboxMedia | null =
    selectedIndex !== null ? lightboxList[selectedIndex] ?? null : null;

  const openIllustrationsLightbox = (index: number) => {
    setLightboxList(
      ILLUSTRATIONS.map((item, idx) => ({
        src: item.src,
        alt: `Illustration ${idx + 1}`,
      })),
    );
    setSelectedIndex(index);
  };

  const openRobloxLightbox = (src: string) => {
    const allRobloxMedia: LightboxMedia[] = ROBLOX_WORKS.flatMap((project) =>
      project.images.map((imageSrc) => ({
        src: imageSrc,
        alt: project.title,
        caption: project.title,
      })),
    );
    const idx = allRobloxMedia.findIndex((item) => item.src === src);
    setLightboxList(allRobloxMedia);
    setSelectedIndex(idx >= 0 ? idx : 0);
  };

  useEffect(() => {
    if (selectedIndex === null || lightboxList.length === 0) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % lightboxList.length,
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + lightboxList.length) % lightboxList.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, lightboxList.length]);

  return (
    <section
      id="works"
      className="border-b border-[#6E76C4]/15 bg-[#06060A] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header + Tabs */}
        <div className="flex flex-col gap-6 border-b border-[#6E76C4]/15 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#959BC2]">Works</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F5FB] text-balance sm:text-4xl">
              Illustrations & Roblox Development
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter creative works"
            className="inline-flex w-fit items-center gap-1 rounded-sm border border-[#6E76C4]/20 bg-[#0B0C18] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'illustrations'}
              onClick={() => setActiveTab('illustrations')}
              className={`rounded-sm px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                activeTab === 'illustrations'
                  ? 'bg-[#9E1B32] text-white'
                  : 'text-[#A2A7C7] hover:text-white'
              }`}
            >
              Illustrations ({ILLUSTRATIONS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'roblox'}
              onClick={() => setActiveTab('roblox')}
              className={`rounded-sm px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                activeTab === 'roblox'
                  ? 'bg-[#9E1B32] text-white'
                  : 'text-[#A2A7C7] hover:text-white'
              }`}
            >
              Roblox Systems ({ROBLOX_WORKS.length})
            </button>
          </div>
        </div>

        {/* Illustrations: True Natural Aspect Ratio Masonry without Labels */}
        {activeTab === 'illustrations' && (
          <div className="mt-10 columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3">
            {ILLUSTRATIONS.map((work, index) => (
              <button
                key={work.id}
                type="button"
                onClick={() => openIllustrationsLightbox(index)}
                aria-label={`View illustration ${index + 1} full size`}
                className="group block w-full break-inside-avoid overflow-hidden border border-[#6E76C4]/20 bg-[#0B0C18] text-left transition-colors duration-150 hover:border-[#C41E3A]/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C41E3A]"
              >
                <ResilientImage
                  src={work.src}
                  alt={`Illustration ${index + 1} by YoggySothhers`}
                  mode="natural"
                  imgClassName="transition-transform duration-300 group-hover:scale-[1.015]"
                />
              </button>
            ))}
          </div>
        )}

        {/* Roblox Development Works */}
        {activeTab === 'roblox' && (
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {ROBLOX_WORKS.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between border border-[#6E76C4]/20 bg-[#0B0C18]"
              >
                <div className="border-b border-[#6E76C4]/15 p-6">
                  <h3 className="font-display text-2xl font-semibold text-[#F4F5FB]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A3A9CC]">
                    {project.description}
                  </p>
                </div>

                <div
                  className={`grid gap-px bg-[#6E76C4]/15 ${
                    project.images.length > 1 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
                  }`}
                >
                  {project.images.map((imageSrc) => (
                    <button
                      key={imageSrc}
                      type="button"
                      onClick={() => openRobloxLightbox(imageSrc)}
                      aria-label={`View ${project.title} preview`}
                      className="group block w-full overflow-hidden bg-[#06060A] text-left transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C41E3A]"
                    >
                      <ResilientImage
                        src={imageSrc}
                        alt={project.title}
                        mode="natural"
                        imgClassName="transition-transform duration-300 group-hover:scale-[1.015]"
                      />
                    </button>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen True-Ratio Lightbox */}
      {selectedMedia && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedMedia.alt}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040408]/94 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[94vh] max-w-[94vw] flex-col border border-[#6E76C4]/25 bg-[#0B0C18]"
          >
            {/* Top Controls */}
            <div className="flex items-center justify-between gap-6 border-b border-[#6E76C4]/15 px-4 py-2.5">
              <span className="text-xs tabular-nums text-[#A2A7C7]">
                {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                {String(lightboxList.length).padStart(2, '0')}
                {selectedMedia.caption ? ` — ${selectedMedia.caption}` : ''}
              </span>

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex h-7 w-7 items-center justify-center border border-[#6E76C4]/25 text-[#D5D8EE] transition-colors hover:border-[#C41E3A] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Uncropped Natural Ratio Media Viewport */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#050509] p-3 sm:p-5">
              <ResilientImage
                src={selectedMedia.src}
                alt={selectedMedia.alt}
                mode="contain"
                className="flex items-center justify-center"
                priority
              />

              {lightboxList.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous work"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + lightboxList.length) % lightboxList.length,
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center border border-[#6E76C4]/30 bg-[#0B0C18]/90 text-[#E5E7F5] transition-colors hover:border-[#C41E3A] hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    aria-label="Next work"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % lightboxList.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center border border-[#6E76C4]/30 bg-[#0B0C18]/90 text-[#E5E7F5] transition-colors hover:border-[#C41E3A] hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
