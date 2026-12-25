import ProjectCard from "./ProjectCard";
import MiniRedisTerminal from "./MiniRedisTerminal";
function Project() {
  return (
    <section id="projects" className="relative w-full bg-ink py-28">
      <div className="max-w-[1440px] mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-[0.65fr_0.35fr]">
          <h2
            className="font-display font-extrabold
                   text-[clamp(28px,4vw,64px)]
                   leading-[1.05] tracking-tight text-white"
          >
            THINGS I'VE
            <br />
            <span className="text-outline">BUILT.</span>
          </h2>
          <p
            className="font-mono text-sm py-20
                  text-zinc-400 leading-relaxed"
          >
            A selection of projects across product engineering, systems, and
            data.
          </p>
        </div>
        <div className=" mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-12">
          <ProjectCard
            number="01"
            title="InternFlow"
            category="FULL-STACK PLATFORM"
            link="https://github.com/anshxio/internship-management-platform"
          ></ProjectCard>

          <ProjectCard
            number="02"
            title="MiniRedis"
            category="SYSTEMS ENGINEERING"
            link="https://github.com/anshxio/MiniRedis"
          >
            <MiniRedisTerminal />
          </ProjectCard>

          <div className="aspect-video border border-zinc-800">
            Academic Management System
          </div>

          <div className="aspect-video border border-zinc-800">
            Stock Analysis
          </div>

          <div className="aspect-video border border-zinc-800">Portfolio</div>

          <div className="aspect-video border border-zinc-800">
            More Projects
          </div>
        </div>
      </div>
    </section>
  );
}
export default Project;
