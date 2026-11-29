import {useState} from 'react';
import {ArrowUpRight, Check, Copy, Mail} from 'lucide-react';
import {PROFILE} from '../data/portfolio';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="bg-[#080912] py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#959BC2]">Contact</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F4F5FB] text-balance sm:text-4xl">
              Socials & Business Inquiries
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A3A9CC] sm:text-base">
              You can find my work across socials below. For commissions, freelance work, or
              business inquiries, feel free to email me directly.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-[#6E76C4]/15 border border-[#6E76C4]/20 bg-[#0B0C18]">
              {/* Business Email Row */}
              <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs text-[#8E94B8]">Business Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-1.5 inline-flex items-center gap-2 text-base font-semibold text-[#F4F5FB] transition-colors hover:text-[#E0435E]"
                  >
                    <Mail className="h-4 w-4 text-[#C41E3A]" />
                    <span>{PROFILE.email}</span>
                  </a>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-[#6E76C4]/25 bg-[#080912] px-3.5 py-2 text-xs font-medium text-[#D5D8EE] transition-colors hover:border-[#C41E3A]/60 hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#E0435E]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 rounded-sm bg-[#9E1B32] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#B8203B]"
                  >
                    <span>Email Me</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Twitter / X Row */}
              <a
                href={PROFILE.twitter.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 p-6 transition-colors hover:bg-[#0E1020]"
              >
                <div>
                  <p className="text-xs text-[#8E94B8]">Twitter / X</p>
                  <p className="mt-1 text-base font-medium text-[#E5E7F5]">
                    {PROFILE.twitter.handle}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#C41E3A]" />
              </a>

              {/* TikTok Row */}
              <a
                href={PROFILE.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 p-6 transition-colors hover:bg-[#0E1020]"
              >
                <div>
                  <p className="text-xs text-[#8E94B8]">TikTok</p>
                  <p className="mt-1 text-base font-medium text-[#E5E7F5]">
                    {PROFILE.tiktok.handle}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#C41E3A]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
