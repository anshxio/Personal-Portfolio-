import { useState, useEffect } from "react";

const commands = [
  { command: "SET name Ansh", response: "OK" },
  { command: "GET name", response: "Ansh" },
  { command: "EXPIRE name 60", response: "(integer) 1" },
  { command: "TTL name", response: "(integer) 59" },
];

function MiniRedisTerminal() {
  const [commandIndex, setCommandIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    // Respect reduced-motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setHistory(commands);
      setCommandIndex(commands.length);
      return;
    }

    let timer;

    if (commandIndex >= commands.length) {
      timer = setTimeout(() => {
        setHistory([]);
        setCommandIndex(0);
        setCharIndex(0);
      }, 3000);
    } else {
      const current = commands[commandIndex];

      if (charIndex < current.command.length) {
        timer = setTimeout(() => {
          setCharIndex((prev) => prev + 1);
        }, 70);
      } else {
        timer = setTimeout(() => {
          setHistory((prev) => [...prev, current]);
          setCommandIndex((prev) => prev + 1);
          setCharIndex(0);
        }, 700);
      }
    }

    return () => clearTimeout(timer);
  }, [commandIndex, charIndex]);

  return (
    <div
      className="w-[84%] h-[83%]
                        bg-ink border border-neon-rose/40
                        flex flex-col overflow-hidden
                        shadow-[0_0_35px_rgba(255,45,149,0.1)]"
    >
      {/* Terminal Toolbar */}
      <div
        className="flex items-center gap-1.5
                            px-3 py-2 shrink-0
                            border-b border-zinc-800"
      >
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

      {/* Terminal Output */}
      <div
        className="flex-1 min-h-0 p-3
                            font-mono text-[clamp(9px,1vw,13px)]
                            leading-relaxed overflow-y-auto"
      >
        {history.map((item, index) => (
          <div key={index}>
            <p className="text-zinc-300">
              <span className="text-neon-rose">❯ </span>
              {item.command}
            </p>

            <p className="text-green-400">{item.response}</p>
          </div>
        ))}

        {/* Currently Typing Command */}
        <p className="text-zinc-300">
          <span className="text-neon-rose">❯ </span>

          {commandIndex < commands.length &&
            commands[commandIndex].command.slice(0, charIndex)}

          {/* Blinking Cursor */}
          <span
            className="inline-block w-1.5 h-3
                                     bg-neon-rose align-middle
                                     terminal-cursor"
          />
        </p>
      </div>
    </div>
  );
}

export default MiniRedisTerminal;
