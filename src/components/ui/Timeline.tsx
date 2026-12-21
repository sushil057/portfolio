type TimelineItem = {
  eyebrow?: string;
  title: string;
  description?: string;
  points?: readonly string[];
};

type TimelineProps = {
  items: readonly TimelineItem[];
};

export function Timeline({ items }: TimelineProps) {
  return (
    <ol className="border-l border-line">
      {items.map((item) => (
        <li key={item.title} className="relative pb-10 pl-7 last:pb-0">
          <span
            className="absolute top-1 -left-[5px] size-[9px] rounded-full border-2 border-paper bg-accent"
            aria-hidden="true"
          />
          {item.eyebrow ? (
            <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
              {item.eyebrow}
            </p>
          ) : null}
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink">{item.title}</h3>
          {item.description ? (
            <p className="mt-3 max-w-2xl leading-7 text-muted">{item.description}</p>
          ) : null}
          {item.points?.length ? (
            <ul className="mt-5 grid gap-2 text-sm text-muted sm:grid-cols-2">
              {item.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-accent" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
