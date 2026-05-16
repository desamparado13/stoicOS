export function Card({ className = "", ...props }) {
  return (
    <div
      className={`rounded-lg border border-sky-100 bg-white/85 shadow-panel ${className}`}
      {...props}
    />
  );
}

export function CardContent({ className = "", ...props }) {
  return <div className={className} {...props} />;
}
