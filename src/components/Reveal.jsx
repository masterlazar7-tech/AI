import { useReveal } from "../hooks";

export default function Reveal({ as: Tag = "div", className = "", children, ...rest }) {
  const [ref, visible] = useReveal();
  return (
    <Tag ref={ref} className={`reveal ${visible ? "is-visible" : ""} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

export function SectionHead({ eyebrow, title, children }) {
  return (
    <Reveal className={`section__head ${children ? "section__head--row" : ""}`}>
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </Reveal>
  );
}
