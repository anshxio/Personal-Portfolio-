function Process() {
  return (
    <section
      id="process"
      className="relative w-full bg-ink py-28 border-t border-zinc-800"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-[0.7fr_0.3fr] items-end gap-8">
          <h2 className="font-display font-extrabold text-[clamp(28px,4vw,64px)] leading-[1.05] tracking-tight text-white">
            HOW IDEAS
            <br />
            BECOME
            <br />
            <span className="text-outline">
              WORKING
              <br />
              PRODUCTS
            </span>
          </h2>
          <p className="font-mono text-sm text-zinc-400 leading-relaxed">
            A focused process keeps every decision connected to the problem it
            needs to solve.
          </p>
        </div>
        <div
          className="mt-16 grid grid-cols-1 md:grid-cols-3
                border-y border-zinc-800
                divide-y md:divide-y-0
                md:divide-x divide-zinc-800"
        >
          <div className="p-8 font-extrabold">
            <span className="font-mono text-xs text-zinc-500">01</span>

            <div className="mt-14 ml-3 w-14 h-14 border broder-zinc-700 rotate-45 flex items-center justify-center">
              <spam className="-rotate-45 text-neon-rose text-2xl">✦</spam>
            </div>

            <h3
              className="mt-10 font-display text-2xl
                       font-semibold text-white"
            >
              Research
            </h3>
            <p
              className="mt-4 font-mono text-sm
                      text-zinc-400 leading-relaxed"
            >
              Understanding the problem, users, and technical constraints before
              writing a line of code.
            </p>
          </div>

          {/* Strategy */}
          <div className="p-8 font-extrabold">
            <span className="font-mono text-xs text-zinc-500">02</span>

            <div className="mt-14 ml-3 w-14 h-14 border broder-zinc-700 rotate-45 flex items-center justify-center">
              <spam className="-rotate-45 text-cerulean text-2xl">✦</spam>
            </div>

            <h3
              className="mt-10 font-display text-2xl
                       font-semibold text-white"
            >
              Strategy
            </h3>
            <p
              className="mt-4 font-mono text-sm
                      text-zinc-400 leading-relaxed"
            >
              Shaping a clear architecture and practical roadmap focused on what
              matters most.
            </p>
          </div>

          {/* Development */}
          <div className="p-8 font-extrabold">
            <span className="font-mono text-xs text-zinc-500">02</span>

            <div className="mt-14 ml-3 w-14 h-14 border broder-zinc-700 rotate-45 flex items-center justify-center">
              <spam className="-rotate-45 text-neon-rose text-2xl">✦</spam>
            </div>

            <h3
              className="mt-10 font-display text-2xl
                       font-semibold text-white"
            >
              Development
            </h3>
            <p
              className="mt-4 font-mono text-sm
                      text-zinc-400 leading-relaxed"
            >
              Building responsive, maintainable products with careful attention
              to every interaction.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Process;
