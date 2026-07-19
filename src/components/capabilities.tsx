import { Reveal } from "./reveal";

type Capability = {
  title: string;
  description: string;
};

export function Capabilities({ items }: { items: Capability[] }) {
  return (
    <div className="capability-grid">
      {items.map((item, index) => (
        <Reveal key={item.title} className="capability" delay={index * 0.05}>
          <span className="capability-number">{String(index + 1).padStart(2, "0")}</span>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </Reveal>
      ))}
    </div>
  );
}
