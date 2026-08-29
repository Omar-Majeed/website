type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  copy?: string;
  light?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  copy,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={`section-heading${light ? ' section-heading--light' : ''}`}>
      <p>{eyebrow}</p>
      <h2 className="display">{title}</h2>
      {copy ? <span>{copy}</span> : null}
    </div>
  );
}
