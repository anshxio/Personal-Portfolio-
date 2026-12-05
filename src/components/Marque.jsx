const technologies = [
    "REACT",
    "TAILWIND CSS",
    "NODE.JS",
    "EXPRESS.JS",
    "POSTGRESQL",
    "JAVA",
    "JAVASCRIPT"
];

const development = [
    "DESIGN",
    "DEVELOP",
    "BUILD",
    "INNOVATE"
];

// Reusable Ribbon Component
function Ribbon({ items, direction, className }) {
    return (
        <div className={`absolute top-1/2 left-1/2
                        -translate-x-1/2 -translate-y-1/2
                        w-[120%] bg-ink border-y
                        py-4 overflow-hidden ${className}`}>

            {/* Animated Track */}
            <div className={`flex w-max ${direction}`}>

                {/* Two Identical Groups */}
                {[0, 1].map((group) => (

                    <div
                        key={group}
                        aria-hidden={group === 1}
                        className="flex items-center gap-8 pr-8 shrink-0"
                    >

                        {[...items, ...items, ...items, ...items].map((item, index) => (

                            <div
                                key={index}
                                className="flex items-center gap-8 shrink-0"
                            >

                                <span className="font-display text-base
                                                 font-bold tracking-wide
                                                 text-white whitespace-nowrap">
                                    {item}
                                </span>

                                <span className="hexagon" />

                            </div>

                        ))}

                    </div>

                ))}

            </div>

        </div>
    );
}

function Marque() {
    return (
        <section className="relative w-full h-[260px] overflow-hidden">

            {/* Scroll Label */}
            <div className="absolute top-6 left-8 flex items-center gap-4">

                <span className="font-mono text-[10px]
                                 tracking-widest text-zinc-500">
                    SCROLL TO EXPLORE
                </span>

                <span className="w-14 h-px bg-zinc-700" />

            </div>

            {/* Blue Ribbon */}
            <Ribbon
                items={technologies}
                direction="animate-scroll-left"
                className="rotate-[4deg] border-cerulean
                           shadow-[0_0_30px_rgba(0,123,167,0.15)]"
            />

            {/* Pink Ribbon */}
            <Ribbon
                items={development}
                direction="animate-scroll-right"
                className="-rotate-[4deg] border-neon-rose z-10
                           shadow-[0_0_30px_rgba(255,45,149,0.15)]"
            />

        </section>
    );
}

export default Marque;