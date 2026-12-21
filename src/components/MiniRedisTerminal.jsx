function MiniRedisTerminal() {
  return (
    <div
      className="w-[84%] h-[83%] bg-ink border-neon-rose/40 flex flex-col overflow-hidden
             shadow-[0_0_35px_rgba(255,45,149,0.1)]"
    >
      {/*Terminal window */}
      <div className="flex items-center gap-1.5 px-3 py-2 shrink-0 border-b border-zinc-800">
        <span className="w-2 h-2 rounded-full bg-neon-rose" />
        <span className="w-2 h-2 rounded-full bg-neon-rose/60" />
        <span className="w-2 h-2 rounded-full bg-neon-rose/30" />

        <span className="ml-2 font-mono text-[10px] text-zinc-400">
          MiniRedis — CLI
        </span>

        <span className="ml-auto font-mono text-[9px] text-green-400">
          ● DEMO
        </span>
      </div>
      {/* terminal output*/}
      <div className="flex-1 min-h-0 p-3
                            font-mono text-[clamp(9px,1vw,13px)]
                            leading-relaxed overflow-y-auto">

                <p className="text-zinc-300">
                    <span className="text-neon-rose">❯ </span>
                    SET name Ansh
                </p>

                <p className="text-green-400">OK</p>

            </div>
    </div>
  );
}
export default MiniRedisTerminal;
