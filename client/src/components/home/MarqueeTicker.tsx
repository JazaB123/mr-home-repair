const ITEMS = [
  'Quality Renovations',
  'Bramley · Johannesburg',
  '20+ Years Experience',
  'NHBRC Registered',
  'On Time & In Budget',
  '550+ Projects Completed',
  'Family Run Business',
  'Built Right. The First Time.',
];

export function MarqueeTicker() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <div className="overflow-hidden bg-brand-yellow py-3.5" aria-hidden="true">
      <div className="animate-marquee flex whitespace-nowrap">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-flex shrink-0 items-center font-display text-sm font-bold uppercase tracking-[0.12em] text-brand-black"
          >
            <span className="px-8">{item}</span>
            <span className="text-brand-black/30">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
