function ProjectCard({ number, title, category, link, children }) {
  return (
    <article className="group min-w-0">
      {/*Preview container */}
      <div
        className="flex items-center justify-center overflow-hidden border border-zinc-800
                 aspect-[16/10]  bg-[#101012] transition-colors duration-300 group-hover:border-cerulean/50"
      >
        {children}
      </div>
      {/*Meta Data preview*/}
      <div className="flex items-center justify-between mt-3 gap-2 font-mono text-[10px] tracking-wider text-zinc-500">
        <span>{number}</span>
        <span>{category}</span>
      </div>
      {/* title row*/}
      <div className="mt-2 flex items-center justify-between gap-3">
        <h3 className="font-display text-xl font-semibold text-white">
          {title}
        </h3>
        {link ? (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${title}`}
            className="w-9 h-9 shrink-0 rounded-full
                                   border border-zinc-700
                                   flex items-center justify-center
                                   text-white transition-all
                                   duration-300
                                   hover:bg-cerulean
                                   hover:border-cerulean"
          >
            ↗
          </a>
        ) : (
          <span className="text-xs text-zinc-500">Coming soon</span>
        )}
      </div>
    </article>
  );
}
export default ProjectCard;
