type SectionHeaderProps = {
  index: string;
  title: string;
  intro?: string;
};

export function SectionHeader({ index, title, intro }: SectionHeaderProps) {
  return (
    <div className="section-header">
      <span className="section-index">{index}</span>
      <div>
        <h2 className="section-title">{title}</h2>
        {intro ? <p className="section-intro">{intro}</p> : null}
      </div>
    </div>
  );
}
