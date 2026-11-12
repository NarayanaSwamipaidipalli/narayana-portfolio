type SectionHeadingProps = {
  /** id for the <h2>, referenced by the section's aria-labelledby. */
  id: string;
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
};

export function SectionHeading({ id, index, eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow flex items-center gap-3 text-blue">
        <span aria-hidden="true" className="text-fg-muted">
          {index}
        </span>
        <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-4 text-[clamp(2rem,1.45rem+2.4vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-fg"
      >
        {title}
      </h2>
      {description ? <p className="mt-4 text-base/7 text-fg-muted sm:text-lg/8">{description}</p> : null}
    </div>
  );
}
