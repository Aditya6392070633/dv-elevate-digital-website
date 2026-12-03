// Keep page content visible at first paint and when a visitor prefers reduced motion.
export default function Reveal({ children, className = "" }) {
  return <div className={className}>{children}</div>;
}
