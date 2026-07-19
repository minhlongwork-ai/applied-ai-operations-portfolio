type Experience = {
  organization: string;
  role: string;
  dates: string;
  location: string;
  highlights: string[];
};

export function CareerTimeline({ items }: { items: Experience[] }) {
  return (
    <ol className="timeline">
      {items.map((item) => (
        <li className="timeline-item" key={`${item.organization}-${item.dates}`}>
          <div>
            <span className="timeline-dates">{item.dates}</span>
            <p className="timeline-role">{item.role}</p>
          </div>
          <div>
            <p className="timeline-org">{item.organization}</p>
            <span className="timeline-location">{item.location}</span>
          </div>
          <ul className="timeline-highlights">
            {item.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
