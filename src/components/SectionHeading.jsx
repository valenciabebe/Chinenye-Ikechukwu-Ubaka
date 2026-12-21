export default function SectionHeading({ eyebrow, children }) {
  return (
    <div className="section-heading">
      <span>{eyebrow}</span>
      <h2>{children}</h2>
      <i aria-hidden="true">✧</i>
    </div>
  );
}
