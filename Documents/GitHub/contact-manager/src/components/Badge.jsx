export default function Badge({ text, color = 'var(--secondary)' }) {
  const isAccent = color === 'var(--accent)';

  return (
    <span
      className="badge"
      style={{
        backgroundColor: color,
        color: isAccent ? '#302500' : '#ffffff',
      }}
    >
      {text}
    </span>
  );
}
