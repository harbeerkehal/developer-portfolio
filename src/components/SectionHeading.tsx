import './SectionHeading.css';

interface SectionHeadingProps {
  number: string;
  label: string;
  description?: string;
}

function SectionHeading({
  number,
  label,
  description,
}: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <div className="section-heading-inner">
        <span className="mono-label">
          {number} / {label}
        </span>

        {description && (
          <span className="section-heading-description mono-label">
            {description}
          </span>
        )}
      </div>
    </div>
  );
}

export default SectionHeading;
