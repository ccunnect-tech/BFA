// This component renders one job or one school.
// React topic: Reusable component. We write it once and use it for experience AND education.
export function TimelineCard({ period, title, place, description }) {
  return (
    <article className="timeline-card">
      <p className="card-period">{period}</p>
      <h3>{title}</h3>
      <p>{place}</p>
      {/* Education has no description, so this line shows only for jobs. */}
      {description && <p>{description}</p>}
    </article>
  );
}
