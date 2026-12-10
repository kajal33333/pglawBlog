export default function InitialsAvatar({ name, className = "" }: { name: string; className?: string }) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <div
      role="img"
      aria-label={`Initials avatar for ${name}`}
      className={`relative isolate flex items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_36%,#fffdf8_0%,#eee7d9_60%,#e6ddca_100%)] ${className}`}
    >
      <div className="ambient-breathe absolute h-48 w-48 rounded-full bg-brand-accent/15 blur-3xl sm:h-64 sm:w-64" />
      <div className="relative grid h-28 w-28 place-items-center rounded-full border border-brand-accent/45 bg-brand-primary text-brand-accent shadow-[0_18px_45px_rgba(7,17,31,.18)] sm:h-36 sm:w-36">
        <span className="font-serif text-5xl tracking-wide sm:text-6xl">{initials}</span>
      </div>
      <span className="absolute bottom-5 text-[9px] font-semibold uppercase tracking-[.25em] text-brand-primary/55">PG Law Offices</span>
    </div>
  );
}
