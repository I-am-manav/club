/**
 * The small mono label used above every section headline. Hero inlines
 * its own pulsing-dot version directly — that's the one place in the
 * film that earns a "live" signal. Everywhere after it, the dot is
 * static: a mark, not a heartbeat. Seven sections all quietly pulsing
 * the same dot at once reads as a nervous tic, not craft — this keeps
 * the motion where it means something and lets the rest of the page
 * settle.
 */
export default function Eyebrow({ children, className = "" }) {
  return (
    <p
      className={`flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-brass sm:text-sm ${className}`}
    >
      <span className="relative flex h-2 w-2 shrink-0 rounded-full bg-brass-bright" />
      {children}
    </p>
  );
}
