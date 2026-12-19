import portrait from "../assets/portrait.png";

function Hero() {
  return (
    <section id="home" className="w-full min-h-[80vh] bg-ink">
      <div className="max-w-[1400px] mx-auto px-8 md:px-12 py-16 grid grid-cols-1 md:grid-cols-[0.35fr_0.65fr] items-center gap-8">
        {/* Left Side */}
        <div className="relative flex items-center justify-center py-10">
          {/* Background Glow */}
          <div className="absolute w-[90%] aspect-square rounded-full bg-cerulean/10 blur-[80px]" />
          {/* Outer Ring */}
          <div className="absolute w-full aspect-[4/5] rounded-full border border-white/10 rotate-12" />
          {/* Inner Ring */}
          <div className="absolute w-[95%] aspect-[4/5] rounded-full border border-cerulean/30 -rotate-12" />
          {/* Portrait Container */}
          <div className="relative w-full max-w-[420px] aspect-[4/5]">
            {/* Gradient Frame */}
            <div className="portrait-shape w-full h-full bg-linear-to-br from-cerulean via-cerulean/20 to-neon-rose p-[1.5px]">
              <img
                src={portrait}
                alt="My portrait"
                className="portrait-shape w-full h-full object-cover object-center"
              />
            </div>

            {/* Availability Badge */}
            <div className="absolute -top-4 right-0 z-10 flex items-center gap-2 border border-white/10 bg-ink px-4 py-3">
              <span className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_12px_#4ade80]" />

              <span className="font-mono text-[10px] font-semibold tracking-widest text-white">
                AVAILABLE TO BUILD
              </span>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="min-w-0">
          <div className="flex items-center gap-4">
            <span className="w-8 h-[2px] bg-neon-rose" />
            <span className="font-mono text-sm text-gray-400 tracking-widest">
              PERN STACK DEVELOPER
            </span>
          </div>
          <h1 className="mt-6 leading-[0.95] tracking-tight text-white font-display font-extrabold text-[clamp(32px,4.5vw,90px)]">
            <span className="block">BUILDING</span>
            <span className="block">DIGITAL</span>
            <span className="block text-outline">EXPERIENCES</span>
          </h1>
          <p className="mt-8 font-mono text-lg text-zinc-400 leading relaxed max-w-[650]">
            I am <span className="text-white font-semibold">Ansh Sharma</span> 
             &nbsp;a developer turning complex ideas into fast, thoughtful, and
            engaging digital products.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="h-[64px] px-8 inline-flex items-center
                  justify-center gap-4 bg-neon-rose
                  font-mono text-sm font-semibold text-white"
            >
              EXPLORE MY WORK
              <span className="text-xl">↗</span>
            </a>

            {/* Secondary Button */}
            <a
              href="#about"
              className="h-[64px] p-px bg-linear-to-r
                  from-cerulean to-neon-rose"
            >
              <span
                className="h-full px-8 flex items-center
                         justify-center bg-ink font-mono
                         text-sm font-semibold text-white"
              >
                MORE ABOUT ME
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
