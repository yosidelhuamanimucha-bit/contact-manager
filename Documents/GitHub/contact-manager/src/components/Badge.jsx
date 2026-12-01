export default function Badge({ text, color = 'var(--color-primary)' }) {
  return (
    <span
      className="role-badge"
      style={{ '--badge-color': color }}
      title={text}
    >
      {text || 'Sin categoría'}
    </span>
  );
}
