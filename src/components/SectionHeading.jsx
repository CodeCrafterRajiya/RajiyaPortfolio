export default function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  align = 'left',
  className = '',
}) {
  return (
    <div
      className={`section-heading ${
        align === 'center' ? 'section-heading--center' : ''
      } ${className}`.trim()}
      data-reveal
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2 id={id}>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}
