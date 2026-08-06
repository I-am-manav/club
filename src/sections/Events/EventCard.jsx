const TAG_COLOURS = {
  Weekly: "text-baize",
  Tournament: "text-brass",
  Flagship: "text-brass-bright",
  Coaching: "text-chalk/50",
};

/**
 * No card. No panel. No border box. A film's credit roll doesn't put
 * each name in its own bordered tile — it lets the typography and the
 * rhythm of the list do the work. Six events read as an index, not a
 * grid of products: date set small and quiet, title carrying the actual
 * weight, one hairline rule marking where the next one begins.
 */
export default function EventCard({ date, time, title, description, tag, accent }) {
  const tagClass = TAG_COLOURS[tag] ?? TAG_COLOURS.Coaching;

  return (
    <div className="events-card group grid gap-2 border-t border-chalk/[0.08] py-8 sm:grid-cols-[minmax(0,7rem)_1fr] sm:gap-8 sm:py-10">
      <div className="flex flex-row items-baseline gap-3 sm:flex-col sm:items-start sm:gap-1.5">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-chalk/40">
          {date}
        </p>
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-chalk/25">
          {time}
        </p>
      </div>

      <div>
        <div className="flex items-baseline gap-3">
          <h3
            className={`font-display text-2xl font-medium leading-snug tracking-[-0.01em] transition-colors duration-300 sm:text-3xl ${
              accent ? "text-brass-bright" : "text-chalk group-hover:text-brass-bright"
            }`}
          >
            {title}
          </h3>
          <span className={`shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] ${tagClass}`}>
            {tag}
          </span>
        </div>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-chalk/55">{description}</p>
      </div>
    </div>
  );
}
