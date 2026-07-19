import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

type Experiment = {
  title: string;
  description: string;
  href?: string;
};

export function Experiments({ items, linkLabel }: { items: Experiment[]; linkLabel: string }) {
  return (
    <ul className="experiment-list">
      {items.map((item) => (
        <li className="experiment-item" key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          {item.href ? (
            <a
              className="text-link"
              href={item.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${linkLabel}: ${item.title}`}
            >
              {linkLabel}
              <ArrowUpRight aria-hidden size={16} />
            </a>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
