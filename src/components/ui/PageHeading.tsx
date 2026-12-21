type PageHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function PageHeading({ eyebrow, title, description }: PageHeadingProps) {
  return (
    <header className="max-w-3xl">
      {eyebrow ? (
        <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-accent uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">{title}</h1>
      {description ? (
        <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{description}</p>
      ) : null}
    </header>
  );
}
