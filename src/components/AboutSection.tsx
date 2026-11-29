export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-[#6E76C4]/15 bg-[#080912] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wide text-[#959BC2]">About Me</p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-snug tracking-tight text-[#F4F5FB] text-balance sm:text-4xl">
            Hello! I am a freelance artist and developer from the Philippines.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A3A9CC]">
            I split my work between two things I enjoy doing most: drawing dark, moody
            illustrations and building the technical systems behind Roblox games.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#6E76C4]/15 pt-10 md:grid-cols-2 md:gap-12">
          <div>
            <h3 className="font-display text-2xl font-semibold text-[#F1F2F9]">
              Illustrations
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#A3A9CC] sm:text-base">
              For illustrations, I mainly specialize in dark, gothic, atmospheric illustrations of
              all sizes. Whether it is a smaller character piece, a portrait, or a larger full
              composition, I focus on moody lighting, atmosphere, and darker tones with hints of
              purplish-blue and red.
            </p>
          </div>

          <div className="border-t border-[#6E76C4]/15 pt-8 md:border-t-0 md:border-l md:pt-0 md:pl-12">
            <h3 className="font-display text-2xl font-semibold text-[#F1F2F9]">
              Roblox Game Development
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#A3A9CC] sm:text-base">
              For Roblox game developing, I specialize in making frameworks and systems that handle
              the core structure behind gameplay. My work includes A* path generation for tower
              defense maps, platform fighter frameworks, procedural ship generation, and 3D
              animation using the Moon Animator plugin.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
